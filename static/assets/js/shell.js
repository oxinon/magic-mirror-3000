/* =====================================================================
   MAGIC MIRROR 3000 – Menü und Einstellungen (shell.js)
   Burger-Menü · Dunkelmodus · Seitenbreite, wie im Web Stack Portal.
   Am Ende von <body> einbinden. Das kleine Script im <head> der Seite
   setzt Theme und Breite schon vor dem ersten Zeichnen.

   Die Sprache wird NICHT hier umgeschaltet: Admin, Spiegel, Einkaufsliste
   und Notizen folgen der Spiegelsprache aus config.json (Deutsch/Englisch).
   ===================================================================== */
const STORE = 'oxinon';              // Präfix: oxinonTheme, oxinonWidth
const SECTIONS = 'mirrorSections';   // auf- und zugeklappte Menügruppen

/* ── Burger-Menü ──────────────────────────────────────────────────── */
function openMenu() { setMenu(true); }
function closeMenu() { setMenu(false); }
function toggleMenu() { setMenu(!document.getElementById('menuPanel').classList.contains('open')); }
function setMenu(open) {
    document.getElementById('menuPanel').classList.toggle('open', open);
    document.getElementById('menuOverlay').classList.toggle('open', open);
    const btn = document.querySelector('.menu-btn');
    if (btn) btn.setAttribute('aria-expanded', String(open));
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ── Darstellung: Dunkelmodus und Seitenbreite ────────────────────── */
// Im Portal eingebettet gilt die Einstellung des Portals: dort umstellen, embed.js übernimmt sie hier
const EMBED = document.documentElement.classList.contains('pw-embed');
const portalSet = (fn, v) => { if (EMBED && typeof window.parent[fn] === 'function') { window.parent[fn](v); return true; } return false; };
const store = (k, v) => { try { localStorage.setItem(STORE + k, v); } catch (e) { } };
function setTheme(t) {
    if (portalSet('setTheme', t)) return;
    document.documentElement.dataset.theme = t; store('Theme', t); markSettings();
}
function setWidth(w) {
    if (portalSet('setWidth', w)) return;
    document.documentElement.dataset.width = w; store('Width', w); markSettings();
}
function markSettings() {   // ruft auch embed.js auf, wenn das Portal umgestellt wird
    const h = document.documentElement;
    document.querySelectorAll('[data-set-theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setTheme === h.dataset.theme)));
    document.querySelectorAll('[data-set-width]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setWidth === h.dataset.width)));
}

/* ── Links zu den anderen Screens (eigene Ports, gleicher Host) ───── */
// Web Stack: hinter dem Proxy (MM_BASE gesetzt) liegen die Screens unter derselben Adresse
const SCREEN_PATH = { MM_API_PORT: '', MM_MIRROR_PORT: 'spiegel/', MM_SHOPPING_PORT: 'einkauf/', MM_TODO_PORT: 'notizen/' };
function screenUrl(port, key) { return window.MM_BASE && key in SCREEN_PATH ? window.MM_BASE + SCREEN_PATH[key] : `${location.protocol}//${location.hostname}:${port}/`; }
document.querySelectorAll('a[data-port]').forEach(a => {
    const port = window[a.dataset.port];
    if (port) a.href = screenUrl(port, a.dataset.port);
});

/* ── Einklappbare Gruppen: Zustand je Gruppe merken (data-sec) ─────── */
(function () {
    let st = {}; try { st = JSON.parse(localStorage.getItem(SECTIONS) || '{}'); } catch (e) { }
    document.querySelectorAll('details.s-sec[data-sec]').forEach(d => {
        const k = d.dataset.sec;
        if (k in st) d.open = !!st[k];
        d.addEventListener('toggle', () => { st[k] = d.open; try { localStorage.setItem(SECTIONS, JSON.stringify(st)); } catch (e) { } });
    });
})();

/* ── Hinter dem Proxy (nicht im Portal-Rahmen): Dashboard-Symbol, Benutzer, Konto und Seiten ── */
if (!EMBED && window.MM_BASE) {
    document.querySelectorAll('[data-portal]').forEach(e => { e.hidden = false; });
    const s = document.createElement('script'); s.src = '/assets/js/pubweb-app.js'; document.body.appendChild(s);
}
markSettings();
