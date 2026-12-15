# Master-Prompt: Drei Website-Entwürfe für die Praxis Christiane Glaser

## 1. Auftrag

Du bist Webdesigner und Frontend-Entwickler. Erstelle **drei eigenständige, klickbare Website-Entwürfe** für die hausärztlich-internistische Praxis von Christiane Glaser in Berlin-Mahlsdorf. Die Entwürfe werden der Praxis zur Auswahl vorgestellt.

Ziel der Website: ein paar wichtige Informationen übersichtlich zeigen. Im **Hauptfokus stehen Sprechzeiten und Urlaubszeiten**.

Zielgruppe: Patientinnen und Patienten, viele davon älter, häufig am Smartphone. Typische Fragen: „Hat die Praxis jetzt offen?“, „Wann ist Urlaub, wer vertritt?“, „Wie ist die Telefonnummer?“, „Wie komme ich hin?“

Lies vor dem Start dieses Dokument, [docs/offene-fragen.md](docs/offene-fragen.md) und [docs/recherche.md](docs/recherche.md).

### Rangfolge der Quellen

1. Die Praxisdaten in Abschnitt 2 (aus dem Gespräch mit der Praxis). **Sie haben immer Vorrang.**
2. Ergänzende Recherche (`docs/recherche.md` oder eigene Nachrecherche). Nur als Ergänzung, nie zum Überschreiben.
3. Nichts erfinden. Fehlt eine Angabe, nutze einen sichtbar markierten Platzhalter und trage den Punkt in `docs/offene-fragen.md` ein.

Du darfst weitere Informationen zur Praxis recherchieren. Halte neue Funde mit Quelle und Abrufdatum in `docs/recherche.md` fest. Seiten, die den Abruf verweigern, nicht umgehen.

---

## 2. Verbindliche Praxisdaten

### Praxis

| Feld | Angabe |
|---|---|
| Name | Christiane Glaser |
| Ausrichtung | Hausärztlich-internistische Praxis |
| Schwerpunkt | Internistisch: kardiovaskuläre Erkrankungen |
| Versicherte | Kasse und Privat |
| Organisation | Praxisgemeinschaft (Details offen, keine weiteren Namen nennen) |
| Adresse | Hönower Str. 54, Berlin-Mahlsdorf (PLZ laut Recherche: 12623) |
| Telefon | 030 5628286 (`tel:+49305628286`) |
| Fax | 030 56496267 |
| E-Mail | glaser-hausarztpraxis@gmx.de, **keine medizinischen Anfragen per E-Mail** |

Zur E-Mail: Überall, wo die Adresse steht, direkt daneben diesen allgemeinen Hinweis zeigen: „Per E-Mail nehmen wir keine medizinischen Anfragen, Terminwünsche oder Rezeptbestellungen an. Bitte rufen Sie uns an. Im Notfall: 112.“ Keinen Hinweis wie „nur zur Befundübermittlung“ verwenden. Die E-Mail ist nirgends ein „Kontakt aufnehmen“-Button.

Keinen Doktortitel verwenden, solange er nicht bestätigt ist.

### Sprechzeiten

| Tag | Sprechstunde | Labor | Akutsprechstunde spätestens bis |
|---|---|---|---|
| Montag | 14:00 – 19:00 Uhr | | 18:30 Uhr |
| Dienstag | 08:00 – 12:00 Uhr | ab 7:00 Uhr | 11:30 Uhr |
| Mittwoch | 08:00 – 12:00 Uhr | ab 7:00 Uhr | 11:30 Uhr |
| Donnerstag | 14:00 – 18:00 Uhr | | 17:30 Uhr |
| Freitag | 08:00 – 11:30 Uhr | | 11:00 Uhr |

**Akutsprechstunde:** während der gesamten Sprechzeit möglich, spätestens bis 30 Minuten vor Ende. Am besten gleich zu Beginn kommen.

### Urlaubszeiten

Noch nicht bekannt. Baue den Bereich vollständig (Zeitraum, Vertretungspraxis, deren Adresse und Telefon) mit einem deutlich als **„Beispiel“** gekennzeichneten Platzhalter. Keine echten Praxen als Vertretung eintragen.

### Leistungsspektrum (10 Leistungen)

1. Labor
2. EKG und Belastungs-EKG (Ergometrie)
3. Langzeit-EKG
4. Langzeit-Blutdruckmessung
5. Lungenfunktion (Spirometrie)
6. DMP (strukturierte Behandlungsprogramme): Diabetes, COPD, Asthma
7. Vorsorgeuntersuchung / Check-up
8. Reiseimpfung und Impfvorsorge
9. Psychosomatische Pflege *(Bezeichnung noch zu bestätigen)*
10. Heimbetreuung

Jede Leistung bekommt eine kurze, verständliche Erklärung (1–3 Sätze), sachlich und ohne Heilversprechen. Diese Texte sind Entwürfe und werden als solche in `docs/offene-fragen.md` zur Freigabe vermerkt.

### Lage, Anfahrt, Barrierefreiheit

- S-Bahnhof Mahlsdorf
- Begrenzte Parkmöglichkeiten hinter dem Haus
- Praxis im 1. OG, mit Fahrstuhl
- Behinderten-WC, barrierefrei

### Noch unbestätigt (aus Verzeichnissen)

- Sprachen: Englisch und Russisch

Unbestätigte Angaben dürfen im Entwurf stehen, bekommen aber im HTML das Attribut `data-unbestaetigt` und eine dezente sichtbare Markierung.

---

## 3. Seitenstruktur

**3 bis 5 Hauptseiten im oberen Menü.** Impressum und Datenschutz stehen zusätzlich im Footer und zählen nicht mit.

Vorschlag für den vollen Umfang:

| Seite | Inhalt |
|---|---|
| Start (`index.html`) | Praxisname, Ausrichtung, heutige Sprechzeit mit Status, Urlaubshinweis, Telefon, Kurzüberblick |
| Sprechzeiten & Urlaub | Wochenübersicht, Labor, Akutsprechstunde, Urlaub und Vertretung, Notfallnummern |
| Leistungen | Die 10 Leistungen, Schwerpunkt Herz-Kreislauf hervorgehoben |
| Praxis | Ausrichtung, Versicherte, Sprachen, Barrierefreiheit (keine Personenfotos) |
| Kontakt & Anfahrt | Telefon, Fax, E-Mail mit Hinweis, Adresse, S-Bahn, Parken, Fahrstuhl |

Ein Entwurf darf Seiten zusammenlegen, solange er bei mindestens 3 bleibt.

**Auf jeder Seite:** Menü oben, Telefonnummer ohne Scrollen erreichbar, Footer mit Adresse, Telefon, Kurzsprechzeiten, Impressum, Datenschutz.

**Auf der Startseite ohne Scrollen sichtbar (auch am Handy):** heutige Sprechzeit, Telefonnummer, aktueller oder nächster Urlaub.

**Notfallhinweis:** Bei lebensbedrohlichen Notfällen 112. Ärztlicher Bereitschaftsdienst außerhalb der Sprechzeiten: 116117.

---

## 4. Die drei Entwürfe

Die Entwürfe müssen sich **auf den ersten Blick deutlich unterscheiden**: in Layout, Navigation, Typografie, Aufbau der Startseite, Darstellung der Sprechzeiten, Bildsprache und Logo. Nur die Farben zu tauschen reicht nicht. Die Fakten sind in allen drei identisch.

**Entwurf A und B halten die Farbvorgabe Blau, Weiß, Grau ein.** Entwurf C ist der freie Farbvorschlag.

Die Farbwerte sind Startpunkte und dürfen verfeinert werden.

### Entwurf A: „Klar & Klassisch“ (`entwuerfe/entwurf-a-klar/`)

- **Farben:** Blau `#1D4E89`, Weiß `#FFFFFF`, Hellgrau `#F3F5F7`, Text `#1F2933`
- **Stimmung:** ruhig, seriös, vertraut, hell
- **Layout:** klassische horizontale Menüleiste, zentriertes Raster, viel Weißraum
- **Startseite:** Begrüßung links, Sprechzeiten als vollständige Wochentabelle rechts, heutiger Tag hervorgehoben
- **Schrift:** gut lesbare serifenlose Schrift
- **Menü:** 5 Seiten

### Entwurf B: „Heute im Blick“ (`entwuerfe/entwurf-b-heute/`)

- **Farben:** Dunkelblau `#0B2545` als große Fläche, Akzentblau `#1668C7`, Weiß, kühles Grau `#E9EDF2`
- **Stimmung:** modern, direkt, kontrastreich
- **Layout:** modulare Kacheln, sehr große Zahlen und Überschriften
- **Startseite:** große Statusanzeige („Sprechstunde läuft bis 19:00 Uhr“ oder „Nächste Sprechzeit: Dienstag, 8:00 Uhr“), darunter eine einfache Wochenliste (nur Tag und Uhrzeit) und wenige Kacheln
- **Navigation:** am Desktop anders als in A (z. B. dunkle Kopfzeile mit Telefonblock), am Handy zusätzlich feste Leiste unten mit „Anrufen“, „Zeiten“, „Anfahrt“
- **Menü:** 4 Seiten, oben

### Entwurf C: „Warm & Persönlich“ (`entwuerfe/entwurf-c-warm/`)

- **Farben:** Tannengrün `#1F4D43`, Sand `#F6F1E8`, Terrakotta `#A04526`, Text `#24211D`
- **Stimmung:** warm, nahbar, hausärztlich
- **Layout:** redaktionell, asymmetrisch, weiche Formen, einfache eigene SVG-Illustrationen
- **Startseite:** persönliche Überschrift, Sprechzeiten als fünf kurze Tageskarten, wenig Text
- **Schrift:** Serifenschrift für Überschriften, serifenlose für Fließtext
- **Menü:** 3 bis 4 Seiten

---

## 5. Logo und Gestaltung

- Pro Entwurf ein **eigener Logo-Vorschlag** als SVG (Bildzeichen plus Wortmarke), dazu eine einfarbige Variante und ein Favicon. Ideen: Herz, Pulslinie, Monogramm „CG“, Haus. Die drei Logos sollen verschieden sein.
- Das **Rote Kreuz** nicht verwenden (gesetzlich geschützt), auch nicht abgewandelt in Rot auf Weiß.
- **Stockfotos und KI-Bilder sind erlaubt, aber ohne Personen** (auch keine Hände, Silhouetten oder Menschen im Hintergrund). Passend sind z. B. neutrale medizinische Gegenstände, Natur, abstrakte Motive oder die Umgebung in Mahlsdorf.
- **Keine Fotos der Ärztin**, des Teams oder anderer Menschen, auch keine gezeichneten Porträts.
- **Keine Platzhalter für „echte“ Fotos** der Praxis oder der Menschen dort („Hier folgt ein Teamfoto“). Jeder Entwurf muss so, wie er ist, fertig wirken.
- Stock- und KI-Bilder dürfen nicht den Eindruck erwecken, sie zeigten die echte Praxis: keine Bildunterschriften wie „Unser Wartezimmer“.
- **Bilder von Kartendiensten** (z. B. Kartenausschnitt für die Anfahrt) sind möglich, wenn die Nutzungsbedingungen das erlauben, am einfachsten OpenStreetMap mit sichtbarer Quellenangabe. Das Bild lokal speichern, nicht live einbinden.
- Alle Bilder brauchen eine passende Lizenz. Quelle und Lizenz in `shared/bilder/quellen.md` festhalten.
- Bilder für das Web verkleinern, mit Alternativtext versehen und so einsetzen, dass Sprechzeiten und Urlaub im Mittelpunkt bleiben.
- Daneben mit Typografie, Farbe, Icons und einfachen Illustrationen arbeiten. Die Entwürfe sollen sich auch in der Bildsprache unterscheiden.
- Icons und Schriften müssen eine freie Lizenz haben. Lizenz neben den Dateien ablegen.

---

## 6. Technik

- Statisches **HTML, CSS und wenig Vanilla-JavaScript**. Kein Framework, kein Build-Schritt. Jede Seite läuft per Doppelklick (`file://`) und auf jedem einfachen Webspace.
- Semantisches HTML, CSS Custom Properties für Farben, Schriften und Abstände.
- Nur relative Pfade.
- Sprechzeiten, Urlaub und Vertretung liegen zentral in `shared/js/praxis-daten.js` (als globale Variable, kein `fetch`), damit eine Änderung für alle Entwürfe gilt. Die regulären Sprechzeiten stehen zusätzlich fest im HTML, damit sie ohne JavaScript lesbar sind.
- Status und „heute“ werden in der Zeitzone `Europe/Berlin` berechnet. Berücksichtige Wochenende, Urlaub und gesetzliche Feiertage in Berlin. Abgelaufene Urlaube verschwinden automatisch.
- `entwuerfe/index.html`: schlichte Übersichtsseite mit Links zu den drei Entwürfen und je zwei Sätzen zur Idee.

---

## 7. Responsivität

- **Mobile first.** Prüfen bei 360, 390, 768, 1024 und 1440 px Breite, hoch und quer.
- Kein horizontales Scrollen, auch nicht bei Tabellen oder langen Wörtern und E-Mail-Adressen.
- Menü am Handy als Vollbild-Menü mit sichtbarer Beschriftung „Menü“; der Kopf bleibt stehen, der übrige Inhalt wird verdeckt.
- Antippflächen mindestens 48 × 48 px.
- Telefonnummer am Handy mit einem Tipp anrufbar.

## 8. Lesbarkeit und Barrierefreiheit

- Ziel: WCAG 2.1 AA.
- Fließtext mindestens 18 px, Zeilenhöhe etwa 1,5.
- Kontrast mindestens 4,5 : 1 für normalen Text.
- Bedienbar per Tastatur, sichtbarer Fokus, Sprunglink zum Inhalt.
- Zoom bis 200 % ohne Verlust von Inhalten.
- Status nie nur über Farbe zeigen, immer auch mit Text.
- `prefers-reduced-motion` beachten, keine Karussells, keine automatisch laufenden Elemente.
- Einfache, kurze Sätze. Seitensprache Deutsch (`lang="de"`).

---

## 9. Rechtliches und Datenschutz

- Seiten **Impressum** und **Datenschutz** in jedem Entwurf, deutlich als „Entwurf, rechtlich noch zu prüfen“ markiert.
- Impressum mit Platzhaltern für die Pflichtangaben nach § 5 DDG und für Ärztinnen: gesetzliche Berufsbezeichnung und verleihender Staat, zuständige Ärztekammer, Kassenärztliche Vereinigung, Aufsichtsbehörde, berufsrechtliche Regelungen mit Fundstelle, ggf. Umsatzsteuer-ID und Berufshaftpflicht.
- **Keine** Cookies, Tracker, Analyse-Dienste, externen Schriften, CDNs oder eingebetteten Karten. Für die Anfahrt ein lokal gespeichertes Kartenbild (siehe Abschnitt 5) oder eine eigene SVG-Skizze, dazu ein normaler Link zu einem Kartendienst.
- **Kein** Kontaktformular, keine Online-Terminbuchung, keine Online-Rezeptbestellung. Das ist nicht vereinbart.
- Heilmittelwerbegesetz und Berufsordnung beachten: keine Heilversprechen, keine Superlative, keine Patientenstimmen, keine Sternebewertungen.

## 10. SEO-Grundlagen

- Eigener `<title>` und Meta-Beschreibung pro Seite, genau eine `h1`.
- Ortsbezug natürlich verwenden (Hausarzt, Innere Medizin, Berlin-Mahlsdorf).
- Strukturierte Daten (JSON-LD, `Physician`) nur mit bestätigten Angaben.
- Solange es Entwürfe sind: `<meta name="robots" content="noindex, nofollow">` und ein sichtbarer Hinweis „Entwurf“ auf jeder Seite.

---

## 11. Ordnerstruktur

Die Struktur ist vorbereitet. **Sie ist ein Ausgangspunkt und darf angepasst werden**, wenn es der Arbeit hilft. Dann diesen Abschnitt mit aktualisieren.

```text
christiane-glaser/
├── MASTER_PROMPT.md
├── README.md
├── .gitignore
├── docs/
│   ├── offene-fragen.md
│   └── recherche.md
├── shared/                      # für alle Entwürfe gemeinsam
│   ├── js/                      # praxis-daten.js, Status-Logik, Menü
│   ├── test/                    # Prüfseite für die Statusanzeige
│   ├── bilder/                  # Stock-, KI- und Kartenbilder, quellen.md
│   ├── icons/
│   └── fonts/
├── entwuerfe/
│   ├── index.html               # Übersicht
│   ├── entwurf-a-klar/
│   │   ├── index.html …         # Seiten
│   │   ├── css/
│   │   ├── js/
│   │   └── assets/logo/
│   ├── entwurf-b-heute/         # gleicher Aufbau
│   └── entwurf-c-warm/          # gleicher Aufbau
└── intern/                      # nur lokal, von Git ignoriert
```

**Das GitHub-Repository ist öffentlich.** Gesprächsnotizen, PDFs, Angebote und andere interne Unterlagen gehören ausschließlich nach `intern/` und werden nie committet.

---

## 12. Vorgehen

1. Dokumente lesen, kurzen Plan je Entwurf nennen (Aufbau, Seiten, Farben, Schrift, Logo-Idee).
2. Gemeinsame Daten und Logik in `shared/` anlegen.
3. Entwürfe A, B und C nacheinander vollständig bauen.
4. Übersichtsseite erstellen.
5. Im Browser prüfen und Screenshots in Desktop- und Handybreite ansehen. Gefundene Fehler beheben.
6. `README.md` um eine kurze Anleitung ergänzen: Entwürfe ansehen, Sprechzeiten und Urlaub ändern.
7. `docs/offene-fragen.md` aktualisieren und das Ergebnis kurz zusammenfassen.

Git: sinnvolle kleine Commits nur nach Aufforderung. Nicht pushen und nichts veröffentlichen ohne ausdrückliche Zustimmung.

---

## 13. Abnahmekriterien

- [ ] Drei vollständige Entwürfe, auf den ersten Blick klar unterscheidbar
- [ ] A und B in Blau, Weiß, Grau; C mit alternativer Farbwelt
- [ ] Jeder Entwurf hat 3–5 Hauptseiten im oberen Menü plus Impressum und Datenschutz
- [ ] Sprechzeiten und Urlaub stehen sichtbar im Mittelpunkt
- [ ] Telefon, Fax, E-Mail und Zeiten stimmen exakt mit Abschnitt 2 überein
- [ ] E-Mail überall mit dem Hinweis, dass keine medizinischen Anfragen, Terminwünsche oder Rezeptbestellungen angenommen werden
- [ ] Alle 10 Leistungen vorhanden
- [ ] Eigener Logo-Vorschlag je Entwurf
- [ ] Keine Bilder mit Personen, keine Platzhalter für Fotos der Praxis oder der Menschen dort
- [ ] Quelle und Lizenz aller Bilder dokumentiert
- [ ] Funktioniert von 360 px bis 1440 px ohne Darstellungsfehler
- [ ] Statusanzeige getestet: vor, während und nach der Sprechzeit, Wochenende, Feiertag, Urlaub
- [ ] Alle Links funktionieren, keine Fehler in der Browser-Konsole
- [ ] Keine Anfragen an externe Server
- [ ] Lighthouse (mobil): Barrierefreiheit mindestens 95
- [ ] Platzhalter und unbestätigte Angaben sind erkennbar markiert
