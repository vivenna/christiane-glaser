/*
 * Praxisdaten für alle drei Entwürfe
 * ==================================
 * Hier werden Sprechzeiten, Urlaub und Vertretung gepflegt.
 * Eine Änderung in dieser Datei gilt sofort für alle Entwürfe.
 *
 * WICHTIG: Die regulären Sprechzeiten stehen zusätzlich fest im HTML
 * (damit sie auch ohne JavaScript lesbar sind). Wer die regulären Zeiten
 * ändert, muss sie auch dort anpassen. Siehe README.md.
 *
 * Datumsangaben immer im Format "JJJJ-MM-TT", Uhrzeiten als "HH:MM".
 */
window.PRAXIS_DATEN = {
  name: "Christiane Glaser",
  ausrichtung: "Hausärztlich-internistische Praxis",
  telefon: "030 5628286",
  telefonLink: "tel:+49305628286",
  fax: "030 56496267",
  email: "glaser-hausarztpraxis@gmx.de",
  adresse: { strasse: "Hönower Str. 54", plz: "12623", ort: "Berlin-Mahlsdorf" },

  /*
   * Reguläre Sprechzeiten. Schlüssel = Wochentag (1 = Montag … 5 = Freitag).
   * Fehlende Tage (Samstag, Sonntag) = keine Sprechstunde.
   *   von / bis : Sprechstunde
   *   laborAb   : Labor ab (optional)
   *   akutBis   : Akutsprechstunde spätestens bis
   */
  sprechzeiten: {
    1: { von: "14:00", bis: "19:00", akutBis: "18:30" },
    2: { von: "08:00", bis: "12:00", laborAb: "07:00", akutBis: "11:30" },
    3: { von: "08:00", bis: "12:00", laborAb: "07:00", akutBis: "11:30" },
    4: { von: "14:00", bis: "18:00", akutBis: "17:30" },
    5: { von: "08:00", bis: "11:30", akutBis: "11:00" }
  },

  /*
   * Urlaub und Vertretung.
   * Abgelaufene Einträge werden automatisch ausgeblendet.
   * beispiel: true  -> wird mit „Beispiel“ markiert und NICHT für die
   *                    Statusanzeige („geöffnet/geschlossen“) verwendet.
   * Für echte Urlaube "beispiel" weglassen oder auf false setzen.
   */
  urlaube: [
    {
      von: "2027-07-19",
      bis: "2027-07-30",
      beispiel: true,
      vertretung: {
        name: "Hausarztpraxis Mustermann",
        adresse: "Musterweg 1, 12623 Berlin",
        telefon: "030 XXX XX XX",
        telefonLink: "" /* bei echter Vertretung z. B. "tel:+4930…" */
      }
    }
  ],

  /*
   * Einzelne zusätzliche Schließtage (z. B. Fortbildung, Brückentag).
   * Beispiel: { datum: "2027-05-07", grund: "Fortbildung" }
   */
  schliesstage: [],

  notfall: {
    rettungsdienst: "112",
    bereitschaftsdienst: "116117"
  }
};
