# Website-Entwürfe – Praxis Christiane Glaser

Drei klickbare Website-Entwürfe für die hausärztlich-internistische Praxis Christiane Glaser in Berlin-Mahlsdorf.
Statisches HTML, CSS und etwas JavaScript – ohne Framework, ohne Build-Schritt, ohne externe Dienste.

> **Entwurf, nicht veröffentlicht.** Alle Seiten tragen `noindex, nofollow` und einen sichtbaren Entwurfshinweis.

## Entwürfe ansehen

**Hauptentwurf ist A** – er liegt direkt im Hauptverzeichnis (`index.html`, `sprechzeiten.html`, `leistungen.html`, `praxis.html`, `kontakt.html`, …
mit `css/` und `assets/`) und ist damit die Startseite der GitHub-Pages-Website. Gegenüber der ursprünglichen Fassung hat er einen
nachtblauen Kopf und Startbereich (Blau-auf-Weiß wie B), eine Fußzeile mit Welle und drei Spalten (wie C), keine E-Mail-Adresse auf der
Kontaktseite und als Sprachen nur Deutsch und Englisch.

1. `entwuerfe/index.html` (bzw. `/entwuerfe/` auf der Website) öffnen. Dort sind alle drei Entwürfe verlinkt.
2. Oder direkt:
   - `index.html` im Hauptverzeichnis – A „Klar & Klassisch“ in der überarbeiteten Fassung (5 Seiten)
   - `entwuerfe/entwurf-a-klar/` – nur noch Weiterleitungen auf die Seiten im Hauptverzeichnis, damit alte Links weiter funktionieren
   - `entwuerfe/entwurf-b-heute/index.html` – B „Heute im Blick“ (Dunkelblau, große Statusanzeige, 4 Seiten)
   - `entwuerfe/entwurf-c-warm/index.html` – C „Warm & Persönlich“ (Tannengrün/Sand/Terrakotta, 3 Seiten)

Die Seiten funktionieren per Doppelklick (`file://`) und auf jedem einfachen Webspace.

### Statusanzeige testen

Die Anzeige „Jetzt geöffnet / geschlossen“ rechnet mit der Uhrzeit in Berlin (Wochenende, Berliner Feiertage, Urlaub).
Eine andere Uhrzeit lässt sich an jede Seite anhängen:

```text
entwuerfe/entwurf-b-heute/index.html?jetzt=2026-12-25T10:00
entwuerfe/entwurf-b-heute/index.html?jetzt=2027-07-20T10:00&beispiel=1   (Beispiel-Urlaub zählt mit)
```

Automatische Prüffälle: `shared/test/status-test.html` öffnen.

## Sprechzeiten und Urlaub ändern

Alle Zeiten liegen zentral in **`shared/js/praxis-daten.js`**. Eine Änderung dort gilt für alle drei Entwürfe.

**Urlaub eintragen** – einen Eintrag in `urlaube` anlegen (abgelaufene Urlaube verschwinden automatisch):

```js
{
  von: "2027-07-19",
  bis: "2027-07-30",
  vertretung: {
    name: "Praxis …",
    adresse: "Straße Nr., PLZ Berlin",
    telefon: "030 …",
    telefonLink: "tel:+4930…"
  }
}
```

Den vorhandenen Eintrag mit `beispiel: true` löschen, sobald echte Daten vorliegen. Einträge mit `beispiel: true`
werden als „Beispiel“ markiert und zählen nicht für die Statusanzeige.

**Einzelne Schließtage** (z. B. Fortbildung): in `schliesstage` eintragen, etwa `{ datum: "2027-05-07", grund: "Fortbildung" }`.

**Reguläre Sprechzeiten ändern** – zwei Stellen:

1. `sprechzeiten` in `shared/js/praxis-daten.js` (für Statusanzeige und „heute“)
2. die fest im HTML stehenden Zeiten, damit die Seiten auch ohne JavaScript stimmen. Zu finden mit einer Suche nach
   der alten Uhrzeit, z. B. `14:00`, in `entwuerfe/` (Tabellen, Wochenlisten, Fußzeilen, JSON-LD auf den Startseiten).

**Urlaubs-Hinweis (Popup):** Sobald ein Urlaub läuft oder in den nächsten 28 Tagen beginnt, zeigt jede Seite beim ersten Besuch einen Hinweis mit Zeitraum und Vertretung (`shared/js/urlaub-popup.js`). Danach bleibt unten rechts ein Knopf „Urlaub“. Einträge mit `beispiel: true` zeigen ihn immer, damit man ihn in den Entwürfen sieht. Mit `?popup=1` an der Adresse erscheint er immer, mit `?popup=0` nie.

Gesetzliche Feiertage in Berlin werden automatisch berechnet (`shared/js/praxis-status.js`).

## Aufbau

```text
christiane-glaser/
├── index.html, *.html        Entwurf A (überarbeitet) = Startseite der Website
├── css/, assets/             Gestaltung, Schriften und Logos von Entwurf A
├── MASTER_PROMPT.md          Auftrag und verbindliche Praxisdaten
├── README.md
├── docs/
│   ├── offene-fragen.md      vor Veröffentlichung zu klären
│   └── recherche.md          ergänzende Recherche mit Quellen
├── shared/
│   ├── js/
│   │   ├── praxis-daten.js   Sprechzeiten, Urlaub, Vertretung (hier pflegen)
│   │   ├── praxis-status.js  Status-, Feiertags- und Urlaubslogik
│   │   └── menu.js           Vollbild-Menü am Handy
│   ├── test/                 Prüfseite für die Statusanzeige
│   ├── bilder/               Lageskizze (SVG), Foto Mahlsdorf, quellen.md
│   ├── icons/                eigene Icons (CC0) und LIZENZ.md
│   └── fonts/                freie Webschriften (OFL), lokal gespeichert
├── entwuerfe/
│   ├── index.html            Übersicht mit Vorschaubildern
│   ├── vorschau/             Vorschaubilder für die Übersicht
│   ├── entwurf-a-klar/       index, sprechzeiten, leistungen, praxis, kontakt, impressum, datenschutz
│   ├── entwurf-b-heute/      index, zeiten, leistungen, kontakt, impressum, datenschutz
│   └── entwurf-c-warm/       index, praxis, kontakt, impressum, datenschutz
└── intern/                   nur lokal, von Git ignoriert
```

Jeder Entwurf hat `css/stil.css`, `js/` (B und C), `assets/logo/` (Logo farbig, einfarbig, Bildzeichen, Favicon)
und `assets/fonts/` (Kopie der benötigten Schriften, damit die Seiten auch per Doppelklick in Firefox richtig aussehen).

## Gestaltung

| | A „Klar & Klassisch“ | B „Heute im Blick“ | C „Warm & Persönlich“ |
|---|---|---|---|
| Stil | ruhig, strukturiert, viel Weißraum | modern, große leichte Schrift, feine Linien | warm, redaktionell, weiche Formen |
| Farben | Blau, Weiß, Grau | Nachtblau, Akzentblau, kühles Grau | Tannengrün, Sand, Terrakotta |
| Schrift | Atkinson Hyperlegible Next | DM Sans | Fraunces + Figtree |
| Startseite | Begrüßung + Karte „Auf einen Blick“ | große Statusaussage + einfache Wochenliste + 3 Kacheln | „Heute“-Karte, Foto, fünf Tageskarten |
| Bildsprache | Linienzeichnung Mahlsdorf | Herz aus zwei Formen, Kreise, Typografie | flächige Illustration, Foto Dorfkirche |
| Seiten | 5 | 4 | 3 |

Gestaltungsimpulse: die Augenarztpraxis Schleswig (ruhige Struktur, Karte „Auf einen Blick“, Illustration),
Kellnerova und Zahnärzte Neckarau (große, leichte Typografie, feine Linien, hohe Kacheln) sowie – nur für B –
dezente Bewegungen moderner Praxis-Websites. Übernommen wurden Prinzipien, keine Inhalte, Farben oder Grafiken.

- Keine Personen, keine Platzhalter für Fotos. Quellen aller Bilder: `shared/bilder/quellen.md`.
- Keine Cookies, Tracker, CDNs oder eingebetteten Karten; Schriften liegen lokal. Kein Kontaktformular, keine Online-Termine.
- Alle Bewegungen (nur in B) entfallen bei der Systemeinstellung „Bewegung reduzieren“.
