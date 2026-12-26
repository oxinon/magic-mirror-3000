// ── Menü, Hell/Dunkel und Farbschema kommen aus /assets/js/shell.js ──
// (Designvorlage oxinon). Alter Name bleibt als Alias erhalten.
function closeSettingsPanel() { closeMenu(); }

// ── Übersetzungen der Admin-Oberfläche ───────────────────────────
const AT = {
    de: {
        subtitle: 'Widget-Konfiguration',
        menuTitle: 'Menü',
        lookHeader: 'Darstellung', pageWidthLabel: 'Seitenbreite', widthFixed: 'Fest', widthFull: 'Fensterbreite',
        appearanceLabel: 'Erscheinungsbild',
        darkMode: 'Dunkelmodus',
        languageSub: 'Spiegel und Konfiguration',
        pagesLabel: 'Seiten',
        navConfig: 'Konfiguration',
        navConfigSub: 'Widgets, Raster, Veröffentlichung',
        navMirror: 'Spiegelanzeige',
        navShopping: 'Einkaufsliste',
        navTodo: 'Notizen',
        resetDefaultsSub: 'Alle Widgets, mit Rückfrage',
        pageHeading: 'Konfiguration',
        overviewHeading: 'Spiegel-Raster',
        overviewEmpty: 'frei',
        factActive: 'Aktive Widgets',
        factCells: 'Belegte Felder',
        factOverlap: 'Überschneidungen',
        factLang: 'Spiegelsprache',
        statusHeading: 'Status',
        statusApi: 'Konfigurations-API',
        stateOnline: 'online',
        stateOffline: 'nicht erreichbar',
        stateRunning: 'aktiv',
        stateStopped: 'gestoppt',
        stateError: 'Fehler',
        screensLabel: 'Bildschirme',
        filterAll: 'Alle',
        filterOn: 'Aktiv',
        filterOff: 'Inaktiv',
        expandAll: 'Alle aufklappen',
        collapseAll: 'Alle zuklappen',
        overlapWarn: 'überschneidet sich mit',
        publishHeading: 'Veröffentlichung',
        staticHeading: 'Statische Spiegel-Kopie',
        staticHint: 'Erzeugt in regelmäßigen Abständen eine eigenständige <code>index.html</code> mit eingebackenen Widget-Daten, die auch ohne Verbindung zu dieser API läuft. News-Ticker und Rotation laufen per Original-JavaScript weiter.',
        staticAuto: 'Automatisch rendern',
        staticInterval: 'Intervall',
        staticFontsDir: 'Fonts-Verzeichnis',
        staticPublishDir: 'Publish-Verzeichnis',
        staticRenderNow: 'Jetzt rendern',
        optional: 'optional',
        sftpHeading: 'SFTP-Veröffentlichung',
        sftpHint: 'Lädt jede geänderte Datei aus dem Publish-Verzeichnis automatisch per SFTP zu deinem Webspace hoch, sobald sich ihr Inhalt ändert.',
        sftpActive: 'SFTP-Sync aktiv',
        sftpUser: 'Benutzer',
        sftpPassword: 'Passwort',
        sftpPasswordPh: 'leer = Schlüssel nutzen',
        sftpKeyFile: 'SSH-Key-Datei',
        sftpRemoteDir: 'Remote-Verzeichnis',
        sftpTest: 'Verbindung testen',
        pubSaved: 'Gespeichert.',
        pubSaveError: 'Fehler beim Speichern.',
        pubRendering: 'Rendere …',
        pubRendered: 'Kopie aktualisiert.',
        pubRenderFailed: 'Rendern fehlgeschlagen.',
        pubTesting: 'Teste Verbindung …',
        pubTestOk: 'Verbindung erfolgreich.',
        pubTestFailed: 'Verbindung fehlgeschlagen.',
        pubNever: 'noch nie',
        pubLastRender: 'zuletzt gerendert',
        pubLastUpload: 'letzter Upload',
        footNote: 'Einstellungen landen in config.json und werden vom Spiegel innerhalb von 60 s übernommen. Hell/Dunkel und Seitenbreite gelten nur für diesen Browser.',
        onLabel: 'An',
        offLabel: 'Aus',
        mirrorSectionLabel: 'Spiegelanzeige',
        languageLabel: 'Sprache',
        configSectionLabel: 'Konfiguration',
        resetDefaults: 'Auf Standard zurücksetzen',
        previewHeading: 'Spiegel-Anzeige',
        previewBody: 'Die Fullscreen-Anzeige läuft auf einem eigenen Port und übernimmt gespeicherte Änderungen automatisch (Konfiguration wird alle 60\u00a0s neu geladen).',
        openMirrorBtn: 'Spiegel öffnen',
        widgetsHeading: 'Widgets',
        saveBtn: 'Speichern',
        resetConfirm: 'Wirklich alle Widgets auf die Standardeinstellungen zurücksetzen?',
        saveOk: 'Gespeichert',
        saveErrorGeneric: 'Fehler beim Speichern.',
        saveServerUnreachable: 'Server nicht erreichbar.',
        posLabel: (r, c) => `Zeile ${r} · Spalte ${c}`,
        activeLabel: 'Aktiv',
        positionLabel: 'Position im Raster',
        titleLabel: 'Titel',
        titlePlaceholder: 'Leer lassen = automatische Übersetzung',
        widthLabel: 'Breite (Anzahl Kacheln)',
        width1: '1 Kachel', width2: '2 Kacheln', width3: '3 Kacheln', width4: '4 Kacheln (ganze Reihe)',
        searchBtn: 'Suchen',
        searching: 'Suche …',
        noResults: 'Keine Treffer.',
        searchFailed: 'Suche fehlgeschlagen.',
        currentPrefix: 'Aktuell',
        removeGeneric: 'Entfernen',

        widgetTitle_clock: 'Uhr & Datum',
        widgetTitle_calendar: 'Google Kalender',
        widgetTitle_weather: 'Wetter',
        widgetTitle_news: 'Nachrichten-Feed',
        widgetTitle_crypto: 'Krypto-Kurse',
        widgetTitle_stocks: 'Aktienkurse',
        widgetTitle_todo: 'Notizen / To-Do',
        widgetTitle_quote: 'Zitat des Tages',
        widgetTitle_serverStatus: 'Server-Status',
        widgetTitle_warnings: 'Amtliche Warnungen',
        widgetTitle_airQuality: 'Luftqualität',
        widgetTitle_elbePegel: 'Elbe-Pegelstand',
        widgetTitle_ews: 'Apocalypse EWS',
        widgetTitle_defcon: 'DEFCON-Einschätzung',
        widgetTitle_compliments: 'Komplimente',
        widgetTitle_envSensor: 'Umweltstation',
        widgetTitle_aiWidget: 'KI-Widget',
        widgetTitle_aiLight: 'KI-Widget Ampel',
        widgetTitle_aiScore: 'KI-Widget Score-Index',
        widgetTitle_shoppingList: 'Einkaufsliste',

        clockDateFormatLabel: 'Datumsformat (Locale)',
        clockDateFormatDe: 'Deutsch',
        clockDateFormatEn: 'Englisch (US)',
        clock24hLabel: '24-Stunden-Format',
        clockBoldLabel: 'Fett anzeigen',
        clockSecondsLabel: 'Sekunden anzeigen',
        clockDateLabel: 'Datum anzeigen',

        calIcalLabel: 'Private iCal-Adresse',
        calHint: 'Google Kalender → Einstellungen → gewünschter Kalender → „Geheime Adresse im iCal-Format" kopieren. Nur Lesezugriff, es wird nichts an Google zurückgeschrieben.',
        calMaxEventsLabel: 'Max. Anzahl Termine',
        calDaysAheadLabel: 'Zeitraum (Tage im Voraus)',

        weatherLocationLabel: 'Standort',
        weatherLocationPlaceholder: 'Ort suchen, z.B. Hamburg',
        weatherUnitLabel: 'Einheit',
        weatherWarningsToggle: 'Eigene Wetterwarnungen anzeigen',
        weatherStormLabel: 'Sturm ab (Böen km/h)',
        weatherHeatLabel: 'Hitze ab (°C)',
        weatherColdLabel: 'Kälte ab (°C)',
        weatherHint: 'Live-Daten von Open-Meteo, kein API-Key nötig. Warnungen sind selbst berechnete Schwellenwerte, keine offizielle Wetterwarnung eines Wetterdienstes.',

        newsSourcesLabel: 'Quellen (werden im Wechsel angezeigt)',
        newsNameColHeader: 'Anzeigename',
        newsUrlColHeader: 'RSS/Atom-Feed-Adresse (die eigentliche Feed-URL, keine normale Webseite)',
        newsAddSourceBtn: '+ Quelle hinzufügen',
        newsRemoveSource: 'Quelle entfernen',
        newsMaxItemsLabel: 'Max. Anzahl Meldungen je Quelle',
        newsScrollSpeedLabel: 'Lauf-Geschwindigkeit (Sek. je Durchlauf)',
        newsRotationLabel: 'Wechsel-Intervall zwischen Quellen (Sek.)',
        newsHint: 'Bei 2–4 Kacheln erweitert sich das Widget innerhalb seiner Zeile nach rechts (ausgehend von der gewählten Position im Raster links). Belege in dieser Zeile keine weiteren Widgets, sonst überlappen sie sich.',

        cryptoCoinsLabel: 'Coins (CoinGecko-IDs, z.B. bitcoin, ethereum, solana)',
        cryptoAddPlaceholder: 'Coin hinzufügen + Enter',
        cryptoAddBtn: '+ Hinzufügen',
        cryptoHint: 'ID muss der CoinGecko-Bezeichnung entsprechen, z.B. <code>bitcoin</code> statt <code>BTC</code>.',
        cryptoCurrencyLabel: 'Währung',

        todoEntriesLabel: 'Einträge',
        todoEntryPlaceholder: 'Eintrag',
        todoAddBtn: '+ Eintrag hinzufügen',
        todoHint: 'Wird nur angezeigt – auf der Spiegelanzeige selbst nicht anklickbar.',

        shoppingEntriesLabel: 'Artikel',
        shoppingEntryPlaceholder: 'Artikel',
        shoppingAddBtn: '+ Artikel hinzufügen',
        shoppingHint: 'Erledigte Artikel (angehakt) werden auf dem Spiegel ausgeblendet – dort steht nur, was noch zu besorgen ist. Von unterwegs bequem mit dem Handy pflegen unter <code>http://&lt;diese-Server-Adresse&gt;:5033</code>.',

        stocksSymbolsLabel: 'Symbole (Yahoo-Finance-Format)',
        stocksAddPlaceholder: 'Symbol hinzufügen + Enter',
        stocksAddBtn: '+ Hinzufügen',
        stocksHint: 'US-Aktien: <code>AAPL</code>, <code>MSFT</code>, <code>TSLA</code>, <code>NVDA</code> · Deutsche Aktien (Suffix <code>.DE</code>): <code>SAP.DE</code>, <code>VOW3.DE</code> (VW), <code>BMW.DE</code>, <code>ALV.DE</code> (Allianz) · Indizes (Präfix <code>^</code>): <code>^GDAXI</code> (DAX), <code>^GSPC</code> (S&amp;P 500) · Krypto: <code>BTC-USD</code> · ETFs genauso wie Aktien, z.B. <code>VWCE.DE</code>. Kein API-Key nötig, Kurse leicht verzögert.',

        quoteItemsLabel: 'Zitate (eines pro Tag, wechselt automatisch um Mitternacht)',
        quoteColHeaderText: 'Zitat',
        quoteColHeaderAuthor: 'Autor',
        quoteTextPlaceholder: 'Zitattext',
        quoteAuthorPlaceholder: 'Autor (optional)',
        quoteAddBtn: '+ Zitat hinzufügen',
        quoteRemove: 'Zitat entfernen',

        serverFilterLabel: 'Nur diese Container anzeigen (kommagetrennt, leer = alle)',
        serverRotationLabel: 'Wechsel-Intervall bei mehr als 4 Containern (Sek.)',
        serverHint: 'Zeigt maximal 4 Container gleichzeitig – bei mehr wird automatisch in 4er-Gruppen durchgewechselt. Braucht Lesezugriff auf den Docker-Socket. In der <code>docker-compose.yml</code> muss beim <code>magic-mirror</code>-Dienst <code>/var/run/docker.sock:/var/run/docker.sock:ro</code> als Volume eingetragen sein (steht bereits im mitgelieferten <code>docker-compose.snippet.yml</code>).',

        warnLocationLabel: 'Standort',
        warnOtherLocationPlaceholder: 'Anderer Ort oder Postleitzahl',
        warnHint: 'Quelle: NINA (Bundesamt für Bevölkerungsschutz), bündelt DWD-Unwetterwarnungen zusammen mit weiteren amtlichen Warnungen (Katastrophenschutz, Hochwasser) für die gewählte Region. Kein API-Key nötig. Findet die Suche einen Ort nicht, probier es mit der Postleitzahl statt dem Ortsnamen – das funktioniert zuverlässiger.',

        aqiLocationLabel: 'Standort',
        aqiHint: 'Live-Daten von Open-Meteo (dieselbe Quelle wie beim Wetter-Widget), kein API-Key nötig. Zeigt den Europäischen Luftqualitätsindex sowie Feinstaub- und Ozonwerte.',

        pegelStationLabel: 'Pegel-Bezeichnung',
        pegelHint: 'Quelle: PEGELONLINE der Wasserstraßen- und Schifffahrtsverwaltung (WSV), kein API-Key nötig. Standard ist der Pegel Hamburg St. Pauli. Andere Elbe-Pegel z.B. <code>CUXHAVEN</code>, <code>HAMBURG HARBURG</code>, <code>GEESTHACHT</code> – der Name muss (teilweise) mit der offiziellen Pegel-Bezeichnung übereinstimmen.',

        ewsHint: 'Quelle: <a href="https://ews.kylemcdonald.net/" target="_blank" rel="noopener">ews.kylemcdonald.net</a> von Kyle McDonald. Trackt eine feste Kohorte von Business-Jets weltweit über ADS-B-Flugdaten und vergleicht die Anzahl gleichzeitig fliegender Maschinen mit einem gelernten Normalwert für Tageszeit und Wochentag – augenzwinkernd als „Frühwarnsystem" für ungewöhnliche Aktivität gedacht. Stufe 1–2 normal, 4–5 deutlich über dem Erwartungswert. Nutzt einen inoffiziellen, öffentlichen Datenfeed; kein API-Key nötig, kann sich aber theoretisch künftig ändern.',

        defconUrlLabel: 'API-Adresse',
        defconApiKeyLabel: 'API-Key (optional)',
        defconApiKeyPlaceholder: 'Nur falls die Schnittstelle abgesichert ist',
        defconRotationLabel: 'Wechsel-Intervall bei mehr als 4 Regionen (Sek.)',
        defconHint: 'Zeigt alle Regionen aus der API-Antwort mit ihrem aktuellen Wert, maximal 4 gleichzeitig – bei mehr Regionen wird automatisch in 4er-Gruppen durchgewechselt. Läuft der Spiegel im selben Docker-Netzwerk wie <code>defcon-assistant</code>, funktioniert die interne Adresse (<code>http://defcon-assistant:5028/...</code>) direkt, ohne Umweg über das öffentliche Internet.',

        envUrlLabel: 'Sensor-Adresse',
        envHint: 'Adresse deiner T-Display-S3-Umweltstation, z.B. <code>http://192.168.1.50/api/status</code> (die IP wird beim Boot des Geräts auf dessen Display angezeigt). Zeigt Temperatur, Luftfeuchtigkeit, Luftdruck, Luftqualitätsindex (IAQ) und den Erschütterungs-/Erdbeben-Status. Kein API-Key nötig.',

        aiUrlLabel: 'Adresse der KI-Quelle',
        aiUrlSharedPlaceholder: 'leer = Adresse aus dem KI-Widget übernehmen',
        aiStaleLabel: 'Daten gelten als veraltet nach (Sek.)',
        aiShowAlertsToggle: 'Offene Alarme anzeigen (max. 3)',
        aiShowValuesToggle: 'Messwerte anzeigen',
        aiShowHeadlineToggle: 'Überschrift unter dem Score anzeigen',
        aiHint: 'Zeigt Status und KI-Kurzfassung der Quelle. Erwartet wird der Widget-Endpunkt, z.B. <code>http://192.168.1.60:5036/api/widget</code> – es genügt auch nur <code>host:5036</code>. Abruf alle 30 Sekunden. Ist die Quelle nicht erreichbar oder sind die Messwerte älter als die eingestellte Zeit, zeigt die Kachel einen Hinweis statt alter Werte. Überschrift und Kurzfassung kommen unverändert aus der Quelle und werden nicht übersetzt.',
        aiLightHint: 'Nur die Stufe als Ampel: Normal = grün, Beobachten = gelb, Warnung = rot, Kritisch = rot pulsierend. Bei veralteten Daten bleiben alle Lampen aus.',
        aiScoreHint: 'Zeigt den Score-Index (Feld <code>health</code>) als große Zahl, eingefärbt nach der aktuellen Stufe.',

        complimentsItemsLabel: 'Komplimente (werden im Wechsel angezeigt)',
        complimentPlaceholder: 'Kompliment',
        complimentsAddBtn: '+ Kompliment hinzufügen',
        complimentsRotationLabel: 'Wechsel-Intervall (Sek.)',
        complimentsHint: 'Klassisches Magic-Mirror-Widget: zeigt nacheinander wechselnde, freundliche Sprüche an. Läuft komplett lokal, kein externer Dienst nötig.',
    },
    en: {
        subtitle: 'Widget Configuration',
        menuTitle: 'Menu',
        lookHeader: 'Appearance', pageWidthLabel: 'Page width', widthFixed: 'Fixed', widthFull: 'Full width',
        appearanceLabel: 'Appearance',
        darkMode: 'Dark mode',
        languageSub: 'Mirror and configuration',
        pagesLabel: 'Pages',
        navConfig: 'Configuration',
        navConfigSub: 'Widgets, grid, publishing',
        navMirror: 'Mirror display',
        navShopping: 'Shopping list',
        navTodo: 'Notes',
        resetDefaultsSub: 'All widgets, asks first',
        pageHeading: 'Configuration',
        overviewHeading: 'Mirror grid',
        overviewEmpty: 'free',
        factActive: 'Active widgets',
        factCells: 'Cells in use',
        factOverlap: 'Overlaps',
        factLang: 'Mirror language',
        statusHeading: 'Status',
        statusApi: 'Configuration API',
        stateOnline: 'online',
        stateOffline: 'unreachable',
        stateRunning: 'running',
        stateStopped: 'stopped',
        stateError: 'error',
        screensLabel: 'Screens',
        filterAll: 'All',
        filterOn: 'Active',
        filterOff: 'Inactive',
        expandAll: 'Expand all',
        collapseAll: 'Collapse all',
        overlapWarn: 'overlaps with',
        publishHeading: 'Publishing',
        staticHeading: 'Static mirror copy',
        staticHint: 'Periodically renders a self-contained <code>index.html</code> with baked-in widget data that works without a connection to this API. News ticker and rotation keep running via the original JavaScript.',
        staticAuto: 'Render automatically',
        staticInterval: 'Interval',
        staticFontsDir: 'Fonts directory',
        staticPublishDir: 'Publish directory',
        staticRenderNow: 'Render now',
        optional: 'optional',
        sftpHeading: 'SFTP publishing',
        sftpHint: 'Uploads every changed file from the publish directory to your web space via SFTP as soon as its content changes.',
        sftpActive: 'SFTP sync active',
        sftpUser: 'User',
        sftpPassword: 'Password',
        sftpPasswordPh: 'empty = use key',
        sftpKeyFile: 'SSH key file',
        sftpRemoteDir: 'Remote directory',
        sftpTest: 'Test connection',
        pubSaved: 'Saved.',
        pubSaveError: 'Error while saving.',
        pubRendering: 'Rendering …',
        pubRendered: 'Copy updated.',
        pubRenderFailed: 'Rendering failed.',
        pubTesting: 'Testing connection …',
        pubTestOk: 'Connection successful.',
        pubTestFailed: 'Connection failed.',
        pubNever: 'never',
        pubLastRender: 'last rendered',
        pubLastUpload: 'last upload',
        footNote: 'Settings are stored in config.json and picked up by the mirror within 60 s. Light/dark and page width apply to this browser only.',
        onLabel: 'On',
        offLabel: 'Off',
        mirrorSectionLabel: 'Mirror Display',
        languageLabel: 'Language',
        configSectionLabel: 'Configuration',
        resetDefaults: 'Reset to defaults',
        previewHeading: 'Mirror Display',
        previewBody: 'The fullscreen display runs on its own port and picks up saved changes automatically (configuration reloads every 60\u00a0s).',
        openMirrorBtn: 'Open mirror',
        widgetsHeading: 'Widgets',
        saveBtn: 'Save',
        resetConfirm: 'Really reset all widgets to their default settings?',
        saveOk: 'Saved',
        saveErrorGeneric: 'Error while saving.',
        saveServerUnreachable: 'Server unreachable.',
        posLabel: (r, c) => `Row ${r} · Column ${c}`,
        activeLabel: 'Active',
        positionLabel: 'Position on the grid',
        titleLabel: 'Title',
        titlePlaceholder: 'Leave empty = automatic translation',
        widthLabel: 'Width (number of tiles)',
        width1: '1 tile', width2: '2 tiles', width3: '3 tiles', width4: '4 tiles (full row)',
        searchBtn: 'Search',
        searching: 'Searching …',
        noResults: 'No results.',
        searchFailed: 'Search failed.',
        currentPrefix: 'Current',
        removeGeneric: 'Remove',

        widgetTitle_clock: 'Clock & Date',
        widgetTitle_calendar: 'Google Calendar',
        widgetTitle_weather: 'Weather',
        widgetTitle_news: 'News Feed',
        widgetTitle_crypto: 'Crypto Prices',
        widgetTitle_stocks: 'Stock Prices',
        widgetTitle_todo: 'Notes / To-Do',
        widgetTitle_quote: 'Quote of the Day',
        widgetTitle_serverStatus: 'Server Status',
        widgetTitle_warnings: 'Official Warnings',
        widgetTitle_airQuality: 'Air Quality',
        widgetTitle_elbePegel: 'Elbe Water Level',
        widgetTitle_ews: 'Apocalypse EWS',
        widgetTitle_defcon: 'DEFCON Assessment',
        widgetTitle_compliments: 'Compliments',
        widgetTitle_envSensor: 'Environment Station',
        widgetTitle_aiWidget: 'AI Widget',
        widgetTitle_aiLight: 'AI Widget Traffic Light',
        widgetTitle_aiScore: 'AI Widget Score Index',
        widgetTitle_shoppingList: 'Shopping List',

        clockDateFormatLabel: 'Date format (locale)',
        clockDateFormatDe: 'German',
        clockDateFormatEn: 'English (US)',
        clock24hLabel: '24-hour format',
        clockBoldLabel: 'Show bold',
        clockSecondsLabel: 'Show seconds',
        clockDateLabel: 'Show date',

        calIcalLabel: 'Private iCal address',
        calHint: 'Google Calendar → Settings → desired calendar → copy "Secret address in iCal format". Read-only, nothing is written back to Google.',
        calMaxEventsLabel: 'Max. number of events',
        calDaysAheadLabel: 'Time range (days ahead)',

        weatherLocationLabel: 'Location',
        weatherLocationPlaceholder: 'Search location, e.g. Hamburg',
        weatherUnitLabel: 'Unit',
        weatherWarningsToggle: 'Show custom weather warnings',
        weatherStormLabel: 'Storm from (gusts km/h)',
        weatherHeatLabel: 'Heat from (°C)',
        weatherColdLabel: 'Cold from (°C)',
        weatherHint: 'Live data from Open-Meteo, no API key needed. Warnings are self-calculated thresholds, not an official weather warning from a weather service.',

        newsSourcesLabel: 'Sources (shown in rotation)',
        newsNameColHeader: 'Display name',
        newsUrlColHeader: 'RSS/Atom feed address (the actual feed URL, not a regular web page)',
        newsAddSourceBtn: '+ Add source',
        newsRemoveSource: 'Remove source',
        newsMaxItemsLabel: 'Max. number of headlines per source',
        newsScrollSpeedLabel: 'Scroll speed (sec. per pass)',
        newsRotationLabel: 'Rotation interval between sources (sec.)',
        newsHint: 'At 2–4 tiles the widget expands to the right within its row (starting from the chosen position on the grid to the left). Don\u2019t place other widgets in that row, or they will overlap.',

        cryptoCoinsLabel: 'Coins (CoinGecko IDs, e.g. bitcoin, ethereum, solana)',
        cryptoAddPlaceholder: 'Add coin + Enter',
        cryptoAddBtn: '+ Add',
        cryptoHint: 'ID must match the CoinGecko name, e.g. <code>bitcoin</code> instead of <code>BTC</code>.',
        cryptoCurrencyLabel: 'Currency',

        todoEntriesLabel: 'Entries',
        todoEntryPlaceholder: 'Entry',
        todoAddBtn: '+ Add entry',
        todoHint: 'Display only – not clickable on the mirror display itself.',

        shoppingEntriesLabel: 'Items',
        shoppingEntryPlaceholder: 'Item',
        shoppingAddBtn: '+ Add item',
        shoppingHint: 'Checked-off items are hidden on the mirror – it only shows what\'s still needed. Edit conveniently from your phone at <code>http://&lt;this-server-address&gt;:5033</code>.',

        stocksSymbolsLabel: 'Symbols (Yahoo Finance format)',
        stocksAddPlaceholder: 'Add symbol + Enter',
        stocksAddBtn: '+ Add',
        stocksHint: 'US stocks: <code>AAPL</code>, <code>MSFT</code>, <code>TSLA</code>, <code>NVDA</code> · German stocks (suffix <code>.DE</code>): <code>SAP.DE</code>, <code>VOW3.DE</code> (VW), <code>BMW.DE</code>, <code>ALV.DE</code> (Allianz) · Indices (prefix <code>^</code>): <code>^GDAXI</code> (DAX), <code>^GSPC</code> (S&amp;P 500) · Crypto: <code>BTC-USD</code> · ETFs work the same as stocks, e.g. <code>VWCE.DE</code>. No API key needed, prices slightly delayed.',

        quoteItemsLabel: 'Quotes (one per day, changes automatically at midnight)',
        quoteColHeaderText: 'Quote',
        quoteColHeaderAuthor: 'Author',
        quoteTextPlaceholder: 'Quote text',
        quoteAuthorPlaceholder: 'Author (optional)',
        quoteAddBtn: '+ Add quote',
        quoteRemove: 'Remove quote',

        serverFilterLabel: 'Only show these containers (comma-separated, empty = all)',
        serverRotationLabel: 'Rotation interval for more than 4 containers (sec.)',
        serverHint: 'Shows a maximum of 4 containers at once – with more, it automatically rotates through groups of 4. Needs read access to the Docker socket. In <code>docker-compose.yml</code>, the <code>magic-mirror</code> service needs <code>/var/run/docker.sock:/var/run/docker.sock:ro</code> as a volume (already included in the provided <code>docker-compose.snippet.yml</code>).',

        warnLocationLabel: 'Location',
        warnOtherLocationPlaceholder: 'Other location or postal code',
        warnHint: 'Source: NINA (Federal Office of Civil Protection), bundles DWD severe weather warnings together with other official warnings (civil protection, flooding) for the selected region. No API key needed. If the search doesn\u2019t find a place, try the postal code instead of the place name – that works more reliably.',

        aqiLocationLabel: 'Location',
        aqiHint: 'Live data from Open-Meteo (same source as the weather widget), no API key needed. Shows the European Air Quality Index as well as particulate matter and ozone levels.',

        pegelStationLabel: 'Station name',
        pegelHint: 'Source: PEGELONLINE from the German Federal Waterways and Shipping Administration (WSV), no API key needed. Default is the Hamburg St. Pauli station. Other Elbe stations e.g. <code>CUXHAVEN</code>, <code>HAMBURG HARBURG</code>, <code>GEESTHACHT</code> – the name must (partially) match the official station name.',

        ewsHint: 'Source: <a href="https://ews.kylemcdonald.net/" target="_blank" rel="noopener">ews.kylemcdonald.net</a> by Kyle McDonald. Tracks a fixed cohort of business jets worldwide via ADS-B flight data and compares the number of aircraft flying at once with a learned baseline for time of day and weekday – tongue-in-cheek framed as an "early warning system" for unusual activity. Level 1–2 is normal, 4–5 significantly above the expected value. Uses an unofficial, public data feed; no API key needed, but it could theoretically change in the future.',

        defconUrlLabel: 'API address',
        defconApiKeyLabel: 'API key (optional)',
        defconApiKeyPlaceholder: 'Only if the endpoint is secured',
        defconRotationLabel: 'Rotation interval for more than 4 regions (sec.)',
        defconHint: 'Shows all regions from the API response with their current value, up to 4 at once – with more regions it automatically rotates through groups of 4. If the mirror runs on the same Docker network as <code>defcon-assistant</code>, the internal address (<code>http://defcon-assistant:5028/...</code>) works directly, without going through the public internet.',

        envUrlLabel: 'Sensor address',
        envHint: 'Address of your T-Display-S3 environment station, e.g. <code>http://192.168.1.50/api/status</code> (the IP is shown on the device\'s display at boot). Shows temperature, humidity, air pressure, an air-quality index (IAQ), and the vibration/earthquake status. No API key needed.',

        aiUrlLabel: 'AI source address',
        aiUrlSharedPlaceholder: 'empty = use the address from the AI widget',
        aiStaleLabel: 'Treat data as outdated after (sec.)',
        aiShowAlertsToggle: 'Show open alerts (max. 3)',
        aiShowValuesToggle: 'Show measured values',
        aiShowHeadlineToggle: 'Show headline below the score',
        aiHint: 'Shows the status and AI summary of the source. Expects the widget endpoint, e.g. <code>http://192.168.1.60:5036/api/widget</code> – just <code>host:5036</code> works too. Polled every 30 seconds. If the source is unreachable or the readings are older than the configured time, the tile shows a notice instead of old values. Headline and summary come unchanged from the source and are not translated.',
        aiLightHint: 'Only the level as a traffic light: Normal = green, Watch = yellow, Warning = red, Critical = pulsing red. With outdated data all lamps stay off.',
        aiScoreHint: 'Shows the score index (field <code>health</code>) as a large number, colored by the current level.',

        complimentsItemsLabel: 'Compliments (shown in rotation)',
        complimentPlaceholder: 'Compliment',
        complimentsAddBtn: '+ Add compliment',
        complimentsRotationLabel: 'Rotation interval (sec.)',
        complimentsHint: 'Classic Magic Mirror widget: shows a sequence of changing, friendly messages. Runs entirely locally, no external service needed.',
    },
};

let adminLang = 'de';
function at(key, ...args) {
    const dict = AT[adminLang] || AT.de;
    const val = dict[key];
    return typeof val === 'function' ? val(...args) : (val ?? key);
}

function applyAdminLanguage(lang) {
    adminLang = (lang === 'en') ? 'en' : 'de';
    document.documentElement.lang = adminLang;
    const dict = AT[adminLang];
    document.querySelectorAll('[data-at]').forEach(el => {
        const v = dict[el.dataset.at];
        if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-at-html]').forEach(el => {
        const v = dict[el.dataset.atHtml];
        if (typeof v === 'string') el.innerHTML = v;
    });
    document.querySelectorAll('[data-at-attr]').forEach(el => el.dataset.atAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(x => x.trim());
        if (attr && typeof dict[key] === 'string') el.setAttribute(attr, dict[key]);
    }));
    document.title = `Magic Mirror 3000 · ${at('pageHeading')}`;
    updateToggleAllLabel();
    if (currentConfig) renderWidgetList();
    if (window.mmPublishRefresh) window.mmPublishRefresh();
}

// ── Sprache (wirkt auf Spiegelanzeige UND diese Konfigurationsseite) ──
async function changeMirrorLanguage(lang) {
    applyAdminLanguage(lang);
    if (!currentConfig) return;
    currentConfig.language = lang;
    try {
        await fetch('api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(currentConfig),
        });
    } catch (e) {
        // Wird beim nächsten regulären Speichern ohnehin mit übertragen.
    }
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
}

// ── Positionen ────────────────────────────────────────────────────
const GRID_ROWS = 4;
const GRID_COLS = 4;
const POSITIONS = [];
for (let r = 1; r <= GRID_ROWS; r++) {
    for (let c = 1; c <= GRID_COLS; c++) {
        POSITIONS.push(`r${r}-c${c}`);
    }
}
function positionLabel(pos) {
    const m = /^r(\d+)-c(\d+)$/.exec(pos || '');
    return m ? at('posLabel', m[1], m[2]) : '–';
}

// Linien-Icons der Designvorlage (assets/js/icons.js), Reihenfolge = Liste
const WIDGET_ICONS = {
    clock: 'clock', calendar: 'calendar', weather: 'sun', news: 'document', crypto: 'chart',
    stocks: 'chart-hx', todo: 'edit', quote: 'mail', serverStatus: 'server', warnings: 'warning',
    airQuality: 'fan', elbePegel: 'droplet', ews: 'globe', defcon: 'bell', compliments: 'user',
    envSensor: 'thermometer',
    aiWidget: 'dashboard', aiLight: 'record', aiScore: 'bars',
    shoppingList: 'check',
};
const WIDGET_IDS = Object.keys(WIDGET_ICONS);

let currentConfig = null;

// ── Config laden ─────────────────────────────────────────────────
function setApiStatus(ok) {
    const dot = document.getElementById('ovApiDot');
    const badge = document.getElementById('ovApiBadge');
    if (dot) dot.className = 'status-dot ' + (ok ? 'ok' : 'error');
    if (badge) badge.textContent = at(ok ? 'stateOnline' : 'stateOffline');
}

async function loadConfig() {
    let data = null;
    try {
        const res = await fetch('api/config', { cache: 'no-store' });
        data = await res.json();
    } catch (e) {
        setApiStatus(false);
        return;
    }
    setApiStatus(!!data.ok);
    if (data.ok) {
        currentConfig = data.config;
        const langSelect = document.getElementById('mirrorLanguageSelect');
        adminLang = currentConfig.language === 'en' ? 'en' : 'de';
        if (langSelect) langSelect.value = adminLang;
        applyAdminLanguage(adminLang);
    }
}

async function saveConfig() {
    const msgEl = document.getElementById('save-msg');
    collectFormIntoConfig();
    try {
        const res = await fetch('api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(currentConfig),
        });
        const result = await res.json();
        if (result.ok) {
            msgEl.textContent = at('saveOk');
            msgEl.className = 'mm-save-msg ok';
            setApiStatus(true);
            renderOverview();
        } else {
            msgEl.textContent = result.msg || at('saveErrorGeneric');
            msgEl.className = 'mm-save-msg error';
        }
    } catch (e) {
        msgEl.textContent = at('saveServerUnreachable');
        msgEl.className = 'mm-save-msg error';
        setApiStatus(false);
    }
    const bar = document.getElementById('saveBar');
    if (bar) { bar.classList.add('flash'); setTimeout(() => bar.classList.remove('flash'), 4000); }
    setTimeout(() => { msgEl.textContent = ''; }, 4000);
}

async function resetConfig() {
    if (!confirm(at('resetConfirm'))) return;
    const res = await fetch('api/config/reset', { method: 'POST' });
    const data = await res.json();
    if (data.ok) {
        currentConfig = data.config;
        const langSelect = document.getElementById('mirrorLanguageSelect');
        adminLang = currentConfig.language === 'en' ? 'en' : 'de';
        if (langSelect) langSelect.value = adminLang;
        applyAdminLanguage(adminLang);
        closeSettingsPanel();
    }
}

function openMirrorPreview() {
    const url = window.MM_BASE ? window.MM_BASE + 'spiegel/' : `${location.protocol}//${location.hostname}:${window.MM_MIRROR_PORT}`;
    window.open(url, '_blank');
}

// ── Rendering ────────────────────────────────────────────────────
function posPickerHtml(widgetId, activePos) {
    const cells = POSITIONS.map(p =>
        `<div class="mm-pos-cell${p === activePos ? ' active' : ''}" data-widget="${widgetId}" data-pos="${p}" onclick="selectPosition('${widgetId}','${p}')" title="${positionLabel(p)}"></div>`
    ).join('');
    return `
        <div>
            <div class="mm-pos-picker" id="pos-picker-${widgetId}">${cells}</div>
            <div class="mm-pos-label" id="pos-label-${widgetId}">${positionLabel(activePos)}</div>
        </div>`;
}

function selectPosition(widgetId, pos) {
    currentConfig.widgets[widgetId].position = pos;
    document.querySelectorAll(`#pos-picker-${widgetId} .mm-pos-cell`).forEach(c => {
        c.classList.toggle('active', c.dataset.pos === pos);
    });
    document.getElementById(`pos-label-${widgetId}`).textContent = positionLabel(pos);
    const badge = document.getElementById(`pos-badge-${widgetId}`);
    if (badge) badge.textContent = positionLabel(pos) + spanSuffix(liveWidgetState(widgetId));
    renderOverview();
}

function widthSelectHtml(wcfg) {
    return `
        <div class="mm-form-row">
            <label>${at('widthLabel')}</label>
            <select data-field="span">
                <option value="1" ${(wcfg.span ?? 1) == 1 ? 'selected' : ''}>${at('width1')}</option>
                <option value="2" ${wcfg.span == 2 ? 'selected' : ''}>${at('width2')}</option>
                <option value="3" ${wcfg.span == 3 ? 'selected' : ''}>${at('width3')}</option>
                <option value="4" ${wcfg.span == 4 ? 'selected' : ''}>${at('width4')}</option>
            </select>
        </div>`;
}

function titleFieldHtml(wcfg) {
    return `
        <div class="mm-form-row">
            <label>${at('titleLabel')}</label>
            <input type="text" data-field="title" placeholder="${at('titlePlaceholder')}" value="${escapeHtml(wcfg.title || '')}">
        </div>`;
}

function widgetSpecificFields(id, wcfg) {
    if (id === 'clock') {
        return `
            <div class="mm-form-grid">
                <div class="mm-form-row">
                    <label>${at('titleLabel')}</label>
                    <input type="text" data-field="title" placeholder="${at('titlePlaceholder')}" value="${escapeHtml(wcfg.title || '')}">
                </div>
                <div class="mm-form-row">
                    <label>${at('clockDateFormatLabel')}</label>
                    <select data-field="dateLocale">
                        <option value="de-DE" ${wcfg.dateLocale === 'de-DE' ? 'selected' : ''}>${at('clockDateFormatDe')}</option>
                        <option value="en-US" ${wcfg.dateLocale === 'en-US' ? 'selected' : ''}>${at('clockDateFormatEn')}</option>
                    </select>
                </div>
                <div class="mm-form-row">
                    <label>${at('widthLabel')}</label>
                    <select data-field="span">
                        <option value="1" ${(wcfg.span ?? 1) == 1 ? 'selected' : ''}>${at('width1')}</option>
                        <option value="2" ${wcfg.span == 2 ? 'selected' : ''}>${at('width2')}</option>
                        <option value="3" ${wcfg.span == 3 ? 'selected' : ''}>${at('width3')}</option>
                        <option value="4" ${wcfg.span == 4 ? 'selected' : ''}>${at('width4')}</option>
                    </select>
                </div>
            </div>
            <div class="mm-switch-row">
                <label class="mm-switch"><input type="checkbox" data-field="format24h" ${wcfg.format24h ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <span class="mm-switch-label">${at('clock24hLabel')}</span>
            </div>
            <div class="mm-switch-row">
                <label class="mm-switch"><input type="checkbox" data-field="bold" ${wcfg.bold ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <span class="mm-switch-label">${at('clockBoldLabel')}</span>
            </div>
            <div class="mm-switch-row">
                <label class="mm-switch"><input type="checkbox" data-field="showSeconds" ${wcfg.showSeconds ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <span class="mm-switch-label">${at('clockSecondsLabel')}</span>
            </div>
            <div class="mm-switch-row">
                <label class="mm-switch"><input type="checkbox" data-field="showDate" ${wcfg.showDate ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <span class="mm-switch-label">${at('clockDateLabel')}</span>
            </div>`;
    }

    if (id === 'calendar') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('calIcalLabel')}</label>
                <input type="url" data-field="icalUrl" placeholder="https://calendar.google.com/calendar/ical/…/private-XXXX/basic.ics" value="${escapeHtml(wcfg.icalUrl || '')}">
            </div>
            <div class="mm-hint">${at('calHint')}</div>
            <div class="mm-form-grid">
                <div class="mm-form-row">
                    <label>${at('calMaxEventsLabel')}</label>
                    <input type="number" min="1" max="30" data-field="maxEvents" value="${wcfg.maxEvents ?? 8}">
                </div>
                <div class="mm-form-row">
                    <label>${at('calDaysAheadLabel')}</label>
                    <input type="number" min="1" max="90" data-field="daysAhead" value="${wcfg.daysAhead ?? 14}">
                </div>
            </div>`;
    }

    if (id === 'weather') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('weatherLocationLabel')}</label>
                <div class="mm-location-search">
                    <input type="text" id="weather-location-input" placeholder="${at('weatherLocationPlaceholder')}" value="">
                    <button type="button" class="btn btn-ghost mm-btn-sm" onclick="searchWeatherLocation()">${at('searchBtn')}</button>
                </div>
                <div class="mm-location-results" id="weather-location-results"></div>
                <div class="mm-location-current" id="weather-location-current">
                    ${at('currentPrefix')}: ${escapeHtml(wcfg.location || '–')} (${wcfg.latitude ?? '–'}, ${wcfg.longitude ?? '–'})
                </div>
                <input type="hidden" data-field="location" id="weather-field-location" value="${escapeHtml(wcfg.location || '')}">
                <input type="hidden" data-field="latitude" id="weather-field-latitude" value="${wcfg.latitude ?? ''}">
                <input type="hidden" data-field="longitude" id="weather-field-longitude" value="${wcfg.longitude ?? ''}">
            </div>
            <div class="mm-form-grid">
                <div class="mm-form-row">
                    <label>${at('weatherUnitLabel')}</label>
                    <select data-field="units">
                        <option value="celsius" ${wcfg.units !== 'fahrenheit' ? 'selected' : ''}>°C</option>
                        <option value="fahrenheit" ${wcfg.units === 'fahrenheit' ? 'selected' : ''}>°F</option>
                    </select>
                </div>
            </div>
            <div class="mm-switch-row">
                <label class="mm-switch"><input type="checkbox" data-field="showWarnings" ${wcfg.showWarnings ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <span class="mm-switch-label">${at('weatherWarningsToggle')}</span>
            </div>
            <div class="mm-form-grid">
                <div class="mm-form-row">
                    <label>${at('weatherStormLabel')}</label>
                    <input type="number" min="20" max="200" data-field="windWarnKmh" value="${wcfg.windWarnKmh ?? 60}">
                </div>
                <div class="mm-form-row">
                    <label>${at('weatherHeatLabel')}</label>
                    <input type="number" min="20" max="50" data-field="heatWarnC" value="${wcfg.heatWarnC ?? 32}">
                </div>
                <div class="mm-form-row">
                    <label>${at('weatherColdLabel')}</label>
                    <input type="number" min="-40" max="10" data-field="coldWarnC" value="${wcfg.coldWarnC ?? -10}">
                </div>
            </div>
            <div class="mm-hint">${at('weatherHint')}</div>`;
    }

    if (id === 'news') {
        const sources = wcfg.sources || [];
        const rows = sources.map((s) => `
            <div class="mm-list-row" data-news-row>
                <input type="text" class="mm-name-field" placeholder="z.B. Tagesschau" data-news-name value="${escapeHtml(s.name || '')}">
                <input type="url" class="mm-url-field" placeholder="https://www.tagesschau.de/xml/rss2/" data-news-url value="${escapeHtml(s.feedUrl || '')}">
                <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-news-row]').remove()" title="${at('newsRemoveSource')}">✕</button>
            </div>`).join('');
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('newsSourcesLabel')}</label>
                <div class="mm-list-editor" id="news-source-list">
                    <div class="mm-list-row mm-list-col-labels" aria-hidden="true">
                        <span class="mm-name-field">${at('newsNameColHeader')}</span>
                        <span class="mm-url-field">${at('newsUrlColHeader')}</span>
                        <span class="mm-list-row-remove-spacer"></span>
                    </div>
                    ${rows}
                </div>
                <button type="button" class="btn btn-ghost mm-btn-sm mm-list-add-btn" onclick="addNewsSourceRow()">${at('newsAddSourceBtn')}</button>
            </div>
            <div class="mm-form-grid">
                ${widthSelectHtml(wcfg)}
                <div class="mm-form-row">
                    <label>${at('newsMaxItemsLabel')}</label>
                    <input type="number" min="1" max="30" data-field="maxItems" value="${wcfg.maxItems ?? 8}">
                </div>
                <div class="mm-form-row">
                    <label>${at('newsScrollSpeedLabel')}</label>
                    <input type="number" min="10" max="180" data-field="scrollSpeedSec" value="${wcfg.scrollSpeedSec ?? 40}">
                </div>
                <div class="mm-form-row">
                    <label>${at('newsRotationLabel')}</label>
                    <input type="number" min="10" max="600" data-field="rotationSec" value="${wcfg.rotationSec ?? 45}">
                </div>
            </div>
            <div class="mm-hint">${at('newsHint')}</div>`;
    }

    if (id === 'crypto') {
        const tags = (wcfg.symbols || []).map(s => `
            <span class="mm-tag" data-symbol="${escapeHtml(s)}">${escapeHtml(s)}<button type="button" onclick="removeCryptoTag(this)">✕</button></span>
        `).join('');
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('cryptoCoinsLabel')}</label>
                <div class="mm-tags" id="crypto-tags">
                    ${tags}
                    <input type="text" id="crypto-tag-input" placeholder="${at('cryptoAddPlaceholder')}" onkeydown="onCryptoTagKeydown(event)">
                    <button type="button" class="btn btn-ghost mm-btn-sm mm-tags-add-btn" onclick="addCryptoTagFromInput()">${at('cryptoAddBtn')}</button>
                </div>
                <div class="mm-hint">${at('cryptoHint')}</div>
            </div>
            <div class="mm-form-row" style="max-width:200px;">
                <label>${at('cryptoCurrencyLabel')}</label>
                <select data-field="currency">
                    <option value="eur" ${wcfg.currency === 'eur' ? 'selected' : ''}>EUR</option>
                    <option value="usd" ${wcfg.currency === 'usd' ? 'selected' : ''}>USD</option>
                    <option value="chf" ${wcfg.currency === 'chf' ? 'selected' : ''}>CHF</option>
                    <option value="gbp" ${wcfg.currency === 'gbp' ? 'selected' : ''}>GBP</option>
                </select>
            </div>`;
    }

    if (id === 'shoppingList') {
        const items = wcfg.items || [];
        const rows = items.map((it) => `
            <div class="mm-list-row" data-shopping-row>
                <label class="mm-switch" style="width:36px;flex-shrink:0;"><input type="checkbox" data-shopping-done ${it.done ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <input type="text" class="mm-text-field" placeholder="${at('shoppingEntryPlaceholder')}" data-shopping-text value="${escapeHtml(it.text || '')}">
                <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-shopping-row]').remove()">✕</button>
            </div>`).join('');
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('shoppingEntriesLabel')}</label>
                <div class="mm-list-editor" id="shopping-item-list">
                    ${rows}
                </div>
                <button type="button" class="btn btn-ghost mm-btn-sm mm-list-add-btn" onclick="addShoppingItemRow()">${at('shoppingAddBtn')}</button>
            </div>
            ${widthSelectHtml(wcfg)}
            <div class="mm-hint">${at('shoppingHint')}</div>`;
    }

    if (id === 'todo') {
        const items = wcfg.items || [];
        const rows = items.map((it) => `
            <div class="mm-list-row" data-todo-row>
                <label class="mm-switch" style="width:36px;flex-shrink:0;"><input type="checkbox" data-todo-done ${it.done ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <input type="text" class="mm-text-field" placeholder="${at('todoEntryPlaceholder')}" data-todo-text value="${escapeHtml(it.text || '')}">
                <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-todo-row]').remove()">✕</button>
            </div>`).join('');
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('todoEntriesLabel')}</label>
                <div class="mm-list-editor" id="todo-item-list">
                    ${rows}
                </div>
                <button type="button" class="btn btn-ghost mm-btn-sm mm-list-add-btn" onclick="addTodoItemRow()">${at('todoAddBtn')}</button>
            </div>
            <div class="mm-hint">${at('todoHint')}</div>`;
    }

    if (id === 'stocks') {
        const tags = (wcfg.symbols || []).map(s => `
            <span class="mm-tag" data-symbol="${escapeHtml(s)}">${escapeHtml(s)}<button type="button" onclick="removeStockTag(this)">✕</button></span>
        `).join('');
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('stocksSymbolsLabel')}</label>
                <div class="mm-tags" id="stock-tags">
                    ${tags}
                    <input type="text" id="stock-tag-input" placeholder="${at('stocksAddPlaceholder')}" onkeydown="onStockTagKeydown(event)">
                    <button type="button" class="btn btn-ghost mm-btn-sm mm-tags-add-btn" onclick="addStockTagFromInput()">${at('stocksAddBtn')}</button>
                </div>
                <div class="mm-hint">${at('stocksHint')}</div>
            </div>`;
    }

    if (id === 'quote') {
        const items = wcfg.items || [];
        const rows = items.map((it) => `
            <div class="mm-list-row" data-quote-row>
                <input type="text" class="mm-text-field" placeholder="${at('quoteTextPlaceholder')}" data-quote-text value="${escapeHtml(it.text || '')}">
                <input type="text" class="mm-name-field" placeholder="${at('quoteAuthorPlaceholder')}" data-quote-author value="${escapeHtml(it.author || '')}">
                <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-quote-row]').remove()" title="${at('quoteRemove')}">✕</button>
            </div>`).join('');
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('quoteItemsLabel')}</label>
                <div class="mm-list-editor" id="quote-item-list">
                    <div class="mm-list-row mm-list-col-labels" aria-hidden="true">
                        <span class="mm-text-field">${at('quoteColHeaderText')}</span>
                        <span class="mm-name-field">${at('quoteColHeaderAuthor')}</span>
                        <span class="mm-list-row-remove-spacer"></span>
                    </div>
                    ${rows}
                </div>
                <button type="button" class="btn btn-ghost mm-btn-sm mm-list-add-btn" onclick="addQuoteItemRow()">${at('quoteAddBtn')}</button>
            </div>
            ${widthSelectHtml(wcfg)}`;
    }

    if (id === 'serverStatus') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('serverFilterLabel')}</label>
                <input type="text" data-field="filter" placeholder="z.B. server-monitor, crypto-assistant" value="${escapeHtml(wcfg.filter || '')}">
            </div>
            <div class="mm-form-row">
                <label>${at('serverRotationLabel')}</label>
                <input type="number" min="5" max="120" data-field="rotationSec" value="${wcfg.rotationSec ?? 15}">
            </div>
            <div class="mm-hint">${at('serverHint')}</div>`;
    }

    if (id === 'warnings') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('warnLocationLabel')}</label>
                <div class="mm-quick-cities">
                    <button type="button" class="mm-chip-btn" onclick='selectWarningsLocation({"label":"Hamburg","ars":"020000000000"})'>Hamburg</button>
                    <button type="button" class="mm-chip-btn" onclick='selectWarningsLocation({"label":"Berlin","ars":"110000000000"})'>Berlin</button>
                    <button type="button" class="mm-chip-btn" onclick='selectWarningsLocation({"label":"München, Kreisfreie Stadt München, Bayern","ars":"091620000000"})'>München</button>
                    <button type="button" class="mm-chip-btn" onclick='selectWarningsLocation({"label":"Bremen","ars":"040110000000"})'>Bremen</button>
                </div>
                <div class="mm-location-search">
                    <input type="text" id="warnings-location-input" placeholder="${at('warnOtherLocationPlaceholder')}" value="">
                    <button type="button" class="btn btn-ghost mm-btn-sm" onclick="searchWarningsLocation()">${at('searchBtn')}</button>
                </div>
                <div class="mm-location-results" id="warnings-location-results"></div>
                <div class="mm-location-current" id="warnings-location-current">
                    ${at('currentPrefix')}: ${escapeHtml(wcfg.location || '–')} (ARS ${escapeHtml(wcfg.ars || '–')})
                </div>
                <input type="hidden" data-field="location" id="warnings-field-location" value="${escapeHtml(wcfg.location || '')}">
                <input type="hidden" data-field="ars" id="warnings-field-ars" value="${escapeHtml(wcfg.ars || '')}">
            </div>
            <div class="mm-hint">${at('warnHint')}</div>`;
    }

    if (id === 'airQuality') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('aqiLocationLabel')}</label>
                <div class="mm-location-search">
                    <input type="text" id="airquality-location-input" placeholder="${at('weatherLocationPlaceholder')}" value="">
                    <button type="button" class="btn btn-ghost mm-btn-sm" onclick="searchAirQualityLocation()">${at('searchBtn')}</button>
                </div>
                <div class="mm-location-results" id="airquality-location-results"></div>
                <div class="mm-location-current" id="airquality-location-current">
                    ${at('currentPrefix')}: ${escapeHtml(wcfg.location || '–')} (${wcfg.latitude ?? '–'}, ${wcfg.longitude ?? '–'})
                </div>
                <input type="hidden" data-field="location" id="airquality-field-location" value="${escapeHtml(wcfg.location || '')}">
                <input type="hidden" data-field="latitude" id="airquality-field-latitude" value="${wcfg.latitude ?? ''}">
                <input type="hidden" data-field="longitude" id="airquality-field-longitude" value="${wcfg.longitude ?? ''}">
            </div>
            <div class="mm-hint">${at('aqiHint')}</div>`;
    }

    if (id === 'elbePegel') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('pegelStationLabel')}</label>
                <input type="text" data-field="station" placeholder="HAMBURG ST. PAULI" value="${escapeHtml(wcfg.station || '')}">
            </div>
            <div class="mm-hint">${at('pegelHint')}</div>`;
    }

    if (id === 'ews') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-hint">${at('ewsHint')}</div>`;
    }

    if (id === 'defcon') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('defconUrlLabel')}</label>
                <input type="url" data-field="url" placeholder="http://defcon-assistant:5028/api/status.json" value="${escapeHtml(wcfg.url || '')}">
            </div>
            <div class="mm-form-row">
                <label>${at('defconApiKeyLabel')}</label>
                <input type="text" data-field="apiKey" placeholder="${at('defconApiKeyPlaceholder')}" value="${escapeHtml(wcfg.apiKey || '')}">
            </div>
            ${widthSelectHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('defconRotationLabel')}</label>
                <input type="number" min="5" max="120" data-field="rotationSec" value="${wcfg.rotationSec ?? 15}">
            </div>
            <div class="mm-hint">${at('defconHint')}</div>`;
    }

    if (id === 'envSensor') {
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('envUrlLabel')}</label>
                <input type="url" data-field="url" placeholder="http://192.168.1.50/api/status" value="${escapeHtml(wcfg.url || '')}">
            </div>
            ${widthSelectHtml(wcfg)}
            <div class="mm-hint">${at('envHint')}</div>`;
    }

    if (id === 'aiWidget' || id === 'aiLight' || id === 'aiScore') {
        const sw = (field, checked, label) => `
            <div class="mm-switch-row">
                <label class="mm-switch"><input type="checkbox" data-field="${field}" ${checked ? 'checked' : ''}><span class="mm-switch-slider"></span></label>
                <span class="mm-switch-label">${at(label)}</span>
            </div>`;
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('aiUrlLabel')}</label>
                <input type="text" data-field="url" placeholder="${id === 'aiWidget' ? 'http://192.168.1.60:5036/api/widget' : at('aiUrlSharedPlaceholder')}" value="${escapeHtml(wcfg.url || '')}">
            </div>
            ${widthSelectHtml(wcfg)}
            ${id === 'aiWidget' ? sw('showAlerts', wcfg.showAlerts !== false, 'aiShowAlertsToggle') + sw('showValues', !!wcfg.showValues, 'aiShowValuesToggle') : ''}
            ${id === 'aiScore' ? sw('showHeadline', wcfg.showHeadline !== false, 'aiShowHeadlineToggle') : ''}
            <div class="mm-form-row">
                <label>${at('aiStaleLabel')}</label>
                <input type="number" min="60" max="86400" data-field="staleAfterSec" value="${wcfg.staleAfterSec ?? 300}">
            </div>
            <div class="mm-hint">${at(id === 'aiLight' ? 'aiLightHint' : id === 'aiScore' ? 'aiScoreHint' : 'aiHint')}</div>`;
    }

    if (id === 'compliments') {
        const items = wcfg.items || [];
        const rows = items.map((text) => `
            <div class="mm-list-row" data-compliment-row>
                <input type="text" class="mm-text-field" placeholder="${at('complimentPlaceholder')}" data-compliment-text value="${escapeHtml(text)}">
                <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-compliment-row]').remove()" title="${at('removeGeneric')}">✕</button>
            </div>`).join('');
        return `
            ${titleFieldHtml(wcfg)}
            <div class="mm-form-row">
                <label>${at('complimentsItemsLabel')}</label>
                <div class="mm-list-editor" id="compliment-item-list">
                    ${rows}
                </div>
                <button type="button" class="btn btn-ghost mm-btn-sm mm-list-add-btn" onclick="addComplimentRow()">${at('complimentsAddBtn')}</button>
            </div>
            <div class="mm-form-grid">
                <div class="mm-form-row">
                    <label>${at('complimentsRotationLabel')}</label>
                    <input type="number" min="3" max="120" data-field="rotationSec" value="${wcfg.rotationSec ?? 10}">
                </div>
                ${widthSelectHtml(wcfg)}
            </div>
            <div class="mm-hint">${at('complimentsHint')}</div>`;
    }

    return '';
}

// ── Luftqualität: Standortsuche (identisch zum Wetter-Widget) ────
async function searchAirQualityLocation() {
    const input = document.getElementById('airquality-location-input');
    const query = input.value.trim();
    const resultsEl = document.getElementById('airquality-location-results');
    if (!query) return;
    resultsEl.innerHTML = `<div class="mm-empty">${at('searching')}</div>`;
    try {
        const res = await fetch('api/geocode?q=' + encodeURIComponent(query));
        const data = await res.json();
        if (!data.ok || !data.results.length) {
            resultsEl.innerHTML = `<div class="mm-empty">${at('noResults')}</div>`;
            return;
        }
        resultsEl.innerHTML = data.results.map((r) =>
            `<div class="mm-location-result" onclick='selectAirQualityLocation(${JSON.stringify(r)})'>${escapeHtml(r.label)}</div>`
        ).join('');
    } catch (e) {
        resultsEl.innerHTML = `<div class="mm-empty">${at('searchFailed')}</div>`;
    }
}

function selectAirQualityLocation(result) {
    document.getElementById('airquality-field-location').value = result.label;
    document.getElementById('airquality-field-latitude').value = result.latitude;
    document.getElementById('airquality-field-longitude').value = result.longitude;
    document.getElementById('airquality-location-current').textContent =
        `${at('currentPrefix')}: ${result.label} (${result.latitude}, ${result.longitude})`;
    document.getElementById('airquality-location-results').innerHTML = '';
    document.getElementById('airquality-location-input').value = '';
}

// ── Aktien-Editor ─────────────────────────────────────────────────
function onStockTagKeydown(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    addStockTagFromInput();
}

function addStockTagFromInput() {
    const input = document.getElementById('stock-tag-input');
    if (!input) return;
    const val = input.value.trim().toLowerCase();
    if (!val) return;
    const container = document.getElementById('stock-tags');
    if ([...container.querySelectorAll('.mm-tag')].some(t => t.dataset.symbol === val)) {
        input.value = '';
        input.focus();
        return;
    }
    const tag = document.createElement('span');
    tag.className = 'mm-tag';
    tag.dataset.symbol = val;
    tag.innerHTML = `${escapeHtml(val)}<button type="button" onclick="removeStockTag(this)">✕</button>`;
    container.insertBefore(tag, input);
    input.value = '';
    input.focus();
}

function removeStockTag(btn) {
    btn.closest('.mm-tag').remove();
}

// ── Zitat-Editor ─────────────────────────────────────────────────
function addQuoteItemRow() {
    const list = document.getElementById('quote-item-list');
    const row = document.createElement('div');
    row.className = 'mm-list-row';
    row.dataset.quoteRow = '';
    row.innerHTML = `
        <input type="text" class="mm-text-field" placeholder="${at('quoteTextPlaceholder')}" data-quote-text value="">
        <input type="text" class="mm-name-field" placeholder="${at('quoteAuthorPlaceholder')}" data-quote-author value="">
        <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-quote-row]').remove()" title="${at('quoteRemove')}">✕</button>`;
    list.appendChild(row);
    row.querySelector('[data-quote-text]').focus();
}

// ── News-Quellen Editor ─────────────────────────────────────────
function addNewsSourceRow() {
    const list = document.getElementById('news-source-list');
    const row = document.createElement('div');
    row.className = 'mm-list-row';
    row.dataset.newsRow = '';
    row.innerHTML = `
        <input type="text" class="mm-name-field" placeholder="z.B. Tagesschau" data-news-name value="">
        <input type="url" class="mm-url-field" placeholder="https://www.tagesschau.de/xml/rss2/" data-news-url value="">
        <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-news-row]').remove()" title="${at('newsRemoveSource')}">✕</button>`;
    list.appendChild(row);
    row.querySelector('[data-news-name]').focus();
}

// ── Notizen-Editor ───────────────────────────────────────────────
function addTodoItemRow() {
    const list = document.getElementById('todo-item-list');
    const row = document.createElement('div');
    row.className = 'mm-list-row';
    row.dataset.todoRow = '';
    row.innerHTML = `
        <label class="mm-switch" style="width:36px;flex-shrink:0;"><input type="checkbox" data-todo-done><span class="mm-switch-slider"></span></label>
        <input type="text" class="mm-text-field" placeholder="${at('todoEntryPlaceholder')}" data-todo-text value="">
        <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-todo-row]').remove()">✕</button>`;
    list.appendChild(row);
    row.querySelector('[data-todo-text]').focus();
}

function addShoppingItemRow() {
    const list = document.getElementById('shopping-item-list');
    const row = document.createElement('div');
    row.className = 'mm-list-row';
    row.dataset.shoppingRow = '';
    row.innerHTML = `
        <label class="mm-switch" style="width:36px;flex-shrink:0;"><input type="checkbox" data-shopping-done><span class="mm-switch-slider"></span></label>
        <input type="text" class="mm-text-field" placeholder="${at('shoppingEntryPlaceholder')}" data-shopping-text value="">
        <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-shopping-row]').remove()">✕</button>`;
    list.appendChild(row);
    row.querySelector('[data-shopping-text]').focus();
}

// ── Komplimente-Editor ────────────────────────────────────────────
function addComplimentRow() {
    const list = document.getElementById('compliment-item-list');
    const row = document.createElement('div');
    row.className = 'mm-list-row';
    row.dataset.complimentRow = '';
    row.innerHTML = `
        <input type="text" class="mm-text-field" placeholder="${at('complimentPlaceholder')}" data-compliment-text value="">
        <button type="button" class="mm-list-row-remove" onclick="this.closest('[data-compliment-row]').remove()" title="${at('removeGeneric')}">✕</button>`;
    list.appendChild(row);
    row.querySelector('[data-compliment-text]').focus();
}

// ── Wetter: Standortsuche ────────────────────────────────────────
async function searchWeatherLocation() {
    const input = document.getElementById('weather-location-input');
    const query = input.value.trim();
    const resultsEl = document.getElementById('weather-location-results');
    if (!query) return;
    resultsEl.innerHTML = `<div class="mm-empty">${at('searching')}</div>`;
    try {
        const res = await fetch('api/geocode?q=' + encodeURIComponent(query));
        const data = await res.json();
        if (!data.ok || !data.results.length) {
            resultsEl.innerHTML = `<div class="mm-empty">${at('noResults')}</div>`;
            return;
        }
        resultsEl.innerHTML = data.results.map((r) =>
            `<div class="mm-location-result" onclick='selectWeatherLocation(${JSON.stringify(r)})'>${escapeHtml(r.label)}</div>`
        ).join('');
    } catch (e) {
        resultsEl.innerHTML = `<div class="mm-empty">${at('searchFailed')}</div>`;
    }
}

function selectWeatherLocation(result) {
    document.getElementById('weather-field-location').value = result.label;
    document.getElementById('weather-field-latitude').value = result.latitude;
    document.getElementById('weather-field-longitude').value = result.longitude;
    document.getElementById('weather-location-current').textContent =
        `${at('currentPrefix')}: ${result.label} (${result.latitude}, ${result.longitude})`;
    document.getElementById('weather-location-results').innerHTML = '';
    document.getElementById('weather-location-input').value = '';
}

// ── Warnungen: Standortsuche ─────────────────────────────────────
async function searchWarningsLocation() {
    const input = document.getElementById('warnings-location-input');
    const query = input.value.trim();
    const resultsEl = document.getElementById('warnings-location-results');
    if (!query) return;
    resultsEl.innerHTML = `<div class="mm-empty">${at('searching')}</div>`;
    try {
        const res = await fetch('api/ags-search?q=' + encodeURIComponent(query));
        const data = await res.json();
        if (!data.ok || !data.results.length) {
            resultsEl.innerHTML = `<div class="mm-empty">${data.msg || at('noResults')}</div>`;
            return;
        }
        resultsEl.innerHTML = data.results.map((r) =>
            `<div class="mm-location-result" onclick='selectWarningsLocation(${JSON.stringify(r)})'>${escapeHtml(r.label)}</div>`
        ).join('');
    } catch (e) {
        resultsEl.innerHTML = `<div class="mm-empty">${at('searchFailed')}</div>`;
    }
}

function selectWarningsLocation(result) {
    document.getElementById('warnings-field-location').value = result.label;
    document.getElementById('warnings-field-ars').value = result.ars;
    document.getElementById('warnings-location-current').textContent =
        `${at('currentPrefix')}: ${result.label} (ARS ${result.ars})`;
    document.getElementById('warnings-location-results').innerHTML = '';
    document.getElementById('warnings-location-input').value = '';
}

function onCryptoTagKeydown(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    addCryptoTagFromInput();
}

function addCryptoTagFromInput() {
    const input = document.getElementById('crypto-tag-input');
    if (!input) return;
    const val = input.value.trim().toLowerCase();
    if (!val) return;
    const container = document.getElementById('crypto-tags');
    if ([...container.querySelectorAll('.mm-tag')].some(t => t.dataset.symbol === val)) {
        input.value = '';
        input.focus();
        return;
    }
    const tag = document.createElement('span');
    tag.className = 'mm-tag';
    tag.dataset.symbol = val;
    tag.innerHTML = `${escapeHtml(val)}<button type="button" onclick="removeCryptoTag(this)">✕</button>`;
    container.insertBefore(tag, input);
    input.value = '';
    input.focus();
}

function removeCryptoTag(btn) {
    btn.closest('.mm-tag').remove();
}

// Aufgeklappte Widgets merken (nur in diesem Tab), damit ein Sprachwechsel
// oder Speichern die offenen Panels nicht zuklappt.
const openWidgets = new Set();
let widgetFilter = 'all';

function renderWidgetList() {
    const list = document.getElementById('widget-list');
    const widgets = currentConfig.widgets;
    list.innerHTML = WIDGET_IDS.map(id => {
        const wcfg = widgets[id] || {};
        const title = at(`widgetTitle_${id}`);
        const open = openWidgets.has(id);
        return `
            <section class="panel mm-widget${open ? ' open' : ''}" data-widget-card="${id}" data-enabled="${wcfg.enabled ? '1' : '0'}" id="widget-${id}">
                <div class="mm-widget-head">
                    <button type="button" class="mm-widget-toggle" aria-expanded="${open}" aria-controls="widget-content-${id}" onclick="toggleWidget('${id}')">
                        <span class="mm-widget-icon">${icon(WIDGET_ICONS[id])}</span>
                        <h3>${title}</h3>
                        <span class="mm-chevron" aria-hidden="true">›</span>
                    </button>
                    <span class="badge mm-pos-badge" id="pos-badge-${id}">${positionLabel(wcfg.position)}${spanSuffix(wcfg)}</span>
                    <span class="chip warn mm-overlap-chip" id="overlap-chip-${id}" hidden></span>
                    <label class="mm-switch" title="${at('activeLabel')}">
                        <input type="checkbox" data-field="enabled" ${wcfg.enabled ? 'checked' : ''} aria-label="${at('activeLabel')}: ${escapeHtml(title)}">
                        <span class="mm-switch-slider"></span>
                    </label>
                </div>
                <div class="mm-widget-content" id="widget-content-${id}">
                    <div class="mm-widget-pos">
                        <span class="mm-field-label">${at('positionLabel')}</span>
                        ${posPickerHtml(id, wcfg.position)}
                    </div>
                    <div class="mm-widget-body" data-widget-body="${id}">
                        ${widgetSpecificFields(id, wcfg)}
                    </div>
                </div>
            </section>`;
    }).join('');
    applyWidgetFilter();
    renderOverview();
}

function spanSuffix(wcfg) {
    const span = Number(wcfg.span) || 1;
    return span > 1 ? ` · ${span}×` : '';
}

function toggleWidget(id, force) {
    const card = document.querySelector(`[data-widget-card="${id}"]`);
    if (!card) return;
    const open = force != null ? force : !card.classList.contains('open');
    card.classList.toggle('open', open);
    card.querySelector('.mm-widget-toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) openWidgets.add(id); else openWidgets.delete(id);
    updateToggleAllLabel();
}

function visibleWidgetIds() {
    return [...document.querySelectorAll('.mm-widget')].filter(c => !c.hidden).map(c => c.dataset.widgetCard);
}

function toggleAllWidgets() {
    const ids = visibleWidgetIds();
    const anyClosed = ids.some(id => !openWidgets.has(id));
    ids.forEach(id => toggleWidget(id, anyClosed));
}

function updateToggleAllLabel() {
    const btn = document.getElementById('toggleAllBtn');
    if (!btn) return;
    const ids = visibleWidgetIds();
    const allOpen = ids.length && ids.every(id => openWidgets.has(id));
    btn.textContent = at(allOpen ? 'collapseAll' : 'expandAll');
}

function setWidgetFilter(f) {
    widgetFilter = f;
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === f ? 'true' : 'false'));
    applyWidgetFilter();
}

function applyWidgetFilter() {
    document.querySelectorAll('.mm-widget').forEach(card => {
        const on = card.dataset.enabled === '1';
        card.hidden = (widgetFilter === 'on' && !on) || (widgetFilter === 'off' && on);
    });
    updateToggleAllLabel();
}

// ── Raster-Übersicht (Live-Vorschau der Belegung im 4×4-Raster) ──────
// Liest den aktuellen Formularzustand (Aktiv, Position, Breite), nicht nur
// die gespeicherte Konfiguration -- so sieht man Überschneidungen schon
// vor dem Speichern.
function liveWidgetState(id) {
    const wcfg = (currentConfig && currentConfig.widgets[id]) || {};
    const card = document.querySelector(`[data-widget-card="${id}"]`);
    const enabledEl = card && card.querySelector('[data-field="enabled"]');
    const spanEl = card && card.querySelector('[data-widget-body] [data-field="span"]');
    return {
        enabled: enabledEl ? enabledEl.checked : !!wcfg.enabled,
        position: wcfg.position,
        span: Math.max(1, Math.min(GRID_COLS, Number(spanEl ? spanEl.value : wcfg.span) || 1)),
    };
}

function renderOverview() {
    const grid = document.getElementById('ovGrid');
    if (!grid || !currentConfig) return;
    const occupancy = {};   // "r-c" -> [ids]
    const placed = [];
    WIDGET_IDS.forEach(id => {
        const st = liveWidgetState(id);
        if (!st.enabled) return;
        const m = /^r(\d+)-c(\d+)$/.exec(st.position || '');
        if (!m) return;
        const r = Number(m[1]), c = Number(m[2]);
        const span = Math.min(st.span, GRID_COLS - c + 1);
        placed.push({ id, r, c, span });
        for (let k = 0; k < span; k++) (occupancy[`${r}-${c + k}`] = occupancy[`${r}-${c + k}`] || []).push(id);
    });
    const overlapping = new Set();
    Object.values(occupancy).forEach(ids => { if (ids.length > 1) ids.forEach(i => overlapping.add(i)); });

    let html = '';
    for (let r = 1; r <= GRID_ROWS; r++) {
        for (let c = 1; c <= GRID_COLS; c++) {
            if (!occupancy[`${r}-${c}`]) html += `<span class="mm-ov-free" style="grid-row:${r};grid-column:${c}">${at('overviewEmpty')}</span>`;
        }
    }
    placed.forEach(p => {
        const cls = overlapping.has(p.id) ? ' overlap' : '';
        html += `<button type="button" class="mm-ov-item${cls}" style="grid-row:${p.r};grid-column:${p.c} / span ${p.span}" onclick="jumpToWidget('${p.id}')" title="${escapeHtml(at('widgetTitle_' + p.id))}">
            <span class="mm-ic">${icon(WIDGET_ICONS[p.id])}</span><span class="mm-ov-name">${escapeHtml(at('widgetTitle_' + p.id))}</span></button>`;
    });
    grid.innerHTML = html;

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('ovActive', `${placed.length} / ${WIDGET_IDS.length}`);
    set('ovCells', `${Object.keys(occupancy).length} / ${GRID_ROWS * GRID_COLS}`);
    set('ovOverlap', String(overlapping.size ? Object.values(occupancy).filter(ids => ids.length > 1).length : 0));
    set('ovLang', adminLang === 'en' ? 'English' : 'Deutsch');
    const ovFact = document.getElementById('ovOverlap');
    if (ovFact) ovFact.closest('.fact').classList.toggle('warn', overlapping.size > 0);

    // Kennzeichnung direkt am Widget-Panel
    WIDGET_IDS.forEach(id => {
        const chip = document.getElementById(`overlap-chip-${id}`);
        if (!chip) return;
        if (!overlapping.has(id)) { chip.hidden = true; return; }
        const others = new Set();
        Object.values(occupancy).forEach(ids => { if (ids.includes(id)) ids.forEach(o => { if (o !== id) others.add(o); }); });
        chip.textContent = `${at('overlapWarn')} ${[...others].map(o => at('widgetTitle_' + o)).join(', ')}`;
        chip.hidden = false;
    });
}

function jumpToWidget(id) {
    if (widgetFilter !== 'all') setWidgetFilter('all');
    toggleWidget(id, true);
    const card = document.getElementById(`widget-${id}`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Formular → Config zurückschreiben ───────────────────────────
function collectFormIntoConfig() {
    WIDGET_IDS.forEach(id => {
        const card = document.querySelector(`[data-widget-card="${id}"]`);
        if (!card) return;
        const wcfg = currentConfig.widgets[id] || {};

        const enabledInput = card.querySelector('[data-field="enabled"]');
        if (enabledInput) wcfg.enabled = enabledInput.checked;

        card.querySelectorAll('[data-widget-body] [data-field]').forEach(el => {
            const field = el.dataset.field;
            if (el.type === 'checkbox') {
                wcfg[field] = el.checked;
            } else if (el.type === 'number') {
                wcfg[field] = Number(el.value);
            } else {
                wcfg[field] = el.value;
            }
        });

        if (id === 'crypto') {
            const tags = card.querySelectorAll('#crypto-tags .mm-tag');
            wcfg.symbols = [...tags].map(t => t.dataset.symbol);
        }

        if (id === 'clock') {
            wcfg.span = Number(wcfg.span) || 1;
        }

        if (id === 'defcon') {
            wcfg.span = Number(wcfg.span) || 1;
        }

        if (id === 'envSensor') {
            wcfg.span = Number(wcfg.span) || 1;
        }

        if (id === 'aiWidget' || id === 'aiLight' || id === 'aiScore') {
            wcfg.span = Number(wcfg.span) || 1;
            wcfg.url = (wcfg.url || '').trim();
            wcfg.staleAfterSec = Math.max(60, Number(wcfg.staleAfterSec) || 300);
        }

        if (id === 'compliments') {
            const rows = card.querySelectorAll('[data-compliment-row]');
            wcfg.items = [...rows].map(r => r.querySelector('[data-compliment-text]').value.trim()).filter(Boolean);
            wcfg.span = Number(wcfg.span) || 1;
        }

        if (id === 'news') {
            const rows = card.querySelectorAll('[data-news-row]');
            wcfg.sources = [...rows].map(r => ({
                name: r.querySelector('[data-news-name]').value.trim(),
                feedUrl: r.querySelector('[data-news-url]').value.trim(),
            })).filter(s => s.feedUrl);
            wcfg.span = Number(wcfg.span) || 1;
        }

        if (id === 'todo') {
            const rows = card.querySelectorAll('[data-todo-row]');
            wcfg.items = [...rows].map(r => ({
                text: r.querySelector('[data-todo-text]').value.trim(),
                done: r.querySelector('[data-todo-done]').checked,
            })).filter(it => it.text);
        }

        if (id === 'shoppingList') {
            const rows = card.querySelectorAll('[data-shopping-row]');
            wcfg.items = [...rows].map(r => ({
                text: r.querySelector('[data-shopping-text]').value.trim(),
                done: r.querySelector('[data-shopping-done]').checked,
            })).filter(it => it.text);
            wcfg.span = Number(wcfg.span) || 1;
        }

        if (id === 'weather') {
            const lat = card.querySelector('#weather-field-latitude').value;
            const lon = card.querySelector('#weather-field-longitude').value;
            wcfg.latitude = lat !== '' ? Number(lat) : null;
            wcfg.longitude = lon !== '' ? Number(lon) : null;
            wcfg.location = card.querySelector('#weather-field-location').value;
        }

        if (id === 'stocks') {
            const tags = card.querySelectorAll('#stock-tags .mm-tag');
            wcfg.symbols = [...tags].map(t => t.dataset.symbol);
        }

        if (id === 'quote') {
            const rows = card.querySelectorAll('[data-quote-row]');
            wcfg.items = [...rows].map(r => ({
                text: r.querySelector('[data-quote-text]').value.trim(),
                author: r.querySelector('[data-quote-author]').value.trim(),
            })).filter(q => q.text);
            wcfg.span = Number(wcfg.span) || 1;
        }

        if (id === 'warnings') {
            wcfg.location = card.querySelector('#warnings-field-location').value;
            wcfg.ars = card.querySelector('#warnings-field-ars').value;
        }

        if (id === 'airQuality') {
            const lat = card.querySelector('#airquality-field-latitude').value;
            const lon = card.querySelector('#airquality-field-longitude').value;
            wcfg.latitude = lat !== '' ? Number(lat) : null;
            wcfg.longitude = lon !== '' ? Number(lon) : null;
            wcfg.location = card.querySelector('#airquality-field-location').value;
        }

        currentConfig.widgets[id] = wcfg;
    });
}

// Änderungen an Aktiv/Breite sofort in Übersicht, Badge und Filter spiegeln
document.addEventListener('change', e => {
    const card = e.target.closest && e.target.closest('[data-widget-card]');
    if (!card) return;
    const field = e.target.dataset.field;
    if (field === 'enabled') {
        card.dataset.enabled = e.target.checked ? '1' : '0';
        applyWidgetFilter();
    }
    if (field === 'enabled' || field === 'span') {
        const id = card.dataset.widgetCard;
        const badge = document.getElementById(`pos-badge-${id}`);
        if (badge) badge.textContent = positionLabel(currentConfig.widgets[id].position) + spanSuffix(liveWidgetState(id));
        renderOverview();
    }
});

function tickClock() {
    const el = document.getElementById('ovClock');
    if (el) el.textContent = new Date().toLocaleTimeString(adminLang === 'en' ? 'en-GB' : 'de-DE', { hour: '2-digit', minute: '2-digit' });
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
    tickClock();
    setInterval(tickClock, 15000);
    // Schwebende Speichern-Leiste nur zeigen, wenn die Buttons im Seitenkopf
    // aus dem Bild gescrollt sind.
    const head = document.querySelector('.page-head .btns');
    const bar = document.getElementById('saveBar');
    if (head && bar && 'IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting)).observe(head);
    } else if (bar) {
        bar.classList.add('show');
    }
    loadConfig();
});
