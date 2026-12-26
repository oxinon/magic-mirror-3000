/* static-mirror-admin.js -- controls for the "Statische Spiegel-Kopie" and
   "SFTP-Veröffentlichung" field groups. Kept separate from admin.js on
   purpose so it doesn't need to understand admin.js's widget-list
   templating. Talks to the same API host as admin.js (relative /api/...
   paths). Texte kommen über at() aus admin.js (Deutsch/Englisch), der
   Status landet zusätzlich in der Status-Übersicht oben auf der Seite. */
(() => {
    const L = (key, fallback) => (window.at ? at(key) : fallback);

    async function getJson(path) {
        const res = await fetch(path, { cache: 'no-store' });
        return res.json();
    }
    async function postJson(path, body) {
        const res = await fetch(path, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });
        return res.json();
    }

    // Kurzmeldung (ok/Fehler) für 4 s, danach wieder die normale Statuszeile.
    const flashUntil = {};
    function flash(el, msg, ok) {
        el.textContent = msg;
        el.className = 'hint mm-save-msg ' + (ok ? 'ok' : 'error');
        flashUntil[el.id] = Date.now() + 4000;
        setTimeout(() => { if (Date.now() >= flashUntil[el.id]) refreshAll(); }, 4100);
    }
    function isFlashing(el) { return Date.now() < (flashUntil[el.id] || 0); }

    function fmtTs(ts) {
        if (!ts) return L('pubNever', 'noch nie');
        return new Date(ts * 1000).toLocaleString((typeof adminLang !== 'undefined' && adminLang === 'en') ? 'en-GB' : 'de-DE');
    }

    function setOverview(prefix, running, error) {
        const dot = document.getElementById(`ov${prefix}Dot`);
        const badge = document.getElementById(`ov${prefix}Badge`);
        const state = error ? 'stateError' : (running ? 'stateRunning' : 'stateStopped');
        if (dot) dot.className = 'status-dot' + (error ? ' error' : (running ? ' ok' : ''));
        if (badge) badge.textContent = L(state, state);
        const chip = document.getElementById(prefix === 'Sm' ? 'smStateChip' : 'sftpStateChip');
        if (chip) chip.textContent = L(running ? 'stateRunning' : 'stateStopped', '');
    }

    // ---------------- Statische Spiegel-Kopie ----------------
    window.smSaveSettings = async function () {
        const msgEl = document.getElementById('smStatusMsg');
        const body = {
            enabled: document.getElementById('smEnabled').checked,
            interval_min: Number(document.getElementById('smInterval').value) || 30,
            publish_dir: document.getElementById('smPublishDir').value,
            fonts_dir: document.getElementById('smFontsDir').value,
        };
        const data = await postJson('api/static-mirror/settings', body);
        flash(msgEl, data.ok ? L('pubSaved', 'Gespeichert.') : (data.msg || L('pubSaveError', 'Fehler beim Speichern.')), data.ok);
        smPollStatus();
    };

    window.smRenderNow = async function () {
        const msgEl = document.getElementById('smStatusMsg');
        flash(msgEl, L('pubRendering', 'Rendere …'), true);
        const data = await postJson('api/static-mirror/render-now', {});
        flash(msgEl, data.ok ? L('pubRendered', 'Kopie aktualisiert.') : (data.msg || L('pubRenderFailed', 'Rendern fehlgeschlagen.')), data.ok);
    };

    async function smLoadSettings() {
        const data = await getJson('api/static-mirror/settings');
        if (!data.ok) return;
        const s = data.settings;
        document.getElementById('smEnabled').checked = !!s.enabled;
        document.getElementById('smInterval').value = s.interval_min || 30;
        document.getElementById('smPublishDir').value = s.publish_dir || '';
        document.getElementById('smFontsDir').value = s.fonts_dir || '';
    }

    async function smPollStatus() {
        try {
            const data = await getJson('api/static-mirror/status');
            if (!data.ok) return;
            setOverview('Sm', data.running, data.last_error);
            const msgEl = document.getElementById('smStatusMsg');
            if (isFlashing(msgEl)) return;
            msgEl.textContent = `${L(data.running ? 'stateRunning' : 'stateStopped', '')} · ${L('pubLastRender', 'zuletzt gerendert')}: ${fmtTs(data.last_render_ts)}` +
                (data.last_error ? ` · ${L('stateError', 'Fehler')}: ${data.last_error}` : '');
            msgEl.className = 'hint mm-save-msg' + (data.last_error ? ' error' : '');
        } catch (e) { setOverview('Sm', false, true); }
    }

    // ---------------- SFTP-Veröffentlichung ----------------
    function sftpBody() {
        return {
            host: document.getElementById('sftpHost').value,
            port: Number(document.getElementById('sftpPort').value) || 22,
            user: document.getElementById('sftpUser').value,
            password: document.getElementById('sftpPassword').value,
            key_file: document.getElementById('sftpKeyFile').value,
            remote_dir: document.getElementById('sftpRemoteDir').value,
        };
    }

    window.sftpSaveSettings = async function () {
        const msgEl = document.getElementById('sftpStatusMsg');
        const body = { enabled: document.getElementById('sftpEnabled').checked, ...sftpBody() };
        const data = await postJson('api/sftp/settings', body);
        flash(msgEl, data.ok ? L('pubSaved', 'Gespeichert.') : (data.msg || L('pubSaveError', 'Fehler beim Speichern.')), data.ok);
        sftpPollStatus();
    };

    window.sftpTestConnection = async function () {
        const msgEl = document.getElementById('sftpStatusMsg');
        flash(msgEl, L('pubTesting', 'Teste Verbindung …'), true);
        const data = await postJson('api/sftp/test', sftpBody());
        flash(msgEl, data.ok ? L('pubTestOk', 'Verbindung erfolgreich.') : (data.msg || L('pubTestFailed', 'Verbindung fehlgeschlagen.')), data.ok);
    };

    async function sftpLoadSettings() {
        const data = await getJson('api/sftp/settings');
        if (!data.ok) return;
        const s = data.settings;
        document.getElementById('sftpEnabled').checked = !!s.enabled;
        document.getElementById('sftpHost').value = s.host || '';
        document.getElementById('sftpPort').value = s.port || 22;
        document.getElementById('sftpUser').value = s.user || '';
        document.getElementById('sftpPassword').value = s.password || '';
        document.getElementById('sftpKeyFile').value = s.key_file || '';
        document.getElementById('sftpRemoteDir').value = s.remote_dir || '';
    }

    async function sftpPollStatus() {
        try {
            const data = await getJson('api/sftp/status');
            if (!data.ok) return;
            setOverview('Sftp', data.running, data.last_error);
            const msgEl = document.getElementById('sftpStatusMsg');
            if (isFlashing(msgEl)) return;
            msgEl.textContent = `${L(data.running ? 'stateRunning' : 'stateStopped', '')} · ${L('pubLastUpload', 'letzter Upload')}: ${fmtTs(data.last_success_ts)}` +
                (data.last_error ? ` · ${L('stateError', 'Fehler')}: ${data.last_error}` : '');
            msgEl.className = 'hint mm-save-msg' + (data.last_error ? ' error' : '');
        } catch (e) { setOverview('Sftp', false, true); }
    }

    function refreshAll() { smPollStatus(); sftpPollStatus(); }
    window.mmPublishRefresh = refreshAll;   // admin.js ruft das nach einem Sprachwechsel auf

    document.addEventListener('DOMContentLoaded', () => {
        smLoadSettings();
        sftpLoadSettings();
        refreshAll();
        setInterval(refreshAll, 15000);
    });
})();
