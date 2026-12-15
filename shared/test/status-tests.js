/*
 * Prüffälle für die Statusanzeige (shared/js/praxis-status.js).
 * Im Browser: shared/test/status-test.html öffnen.
 */
(function () {
  "use strict";
  var S = window.PraxisStatus, H = S.hilfe;
  function zp(isoDatum, hhmm) { return { datum: H.ausIso(isoDatum), min: H.minuten(hhmm) }; }

  var faelle = [
    ["Montag vor der Sprechzeit", zp("2026-12-07", "13:00"), false, { zustand: "spaeter", titel: "Heute ab 14:00 Uhr geöffnet" }],
    ["Montag während der Sprechzeit", zp("2026-12-07", "15:00"), false, { zustand: "offen", titel: "Jetzt geöffnet", zeile: "Sprechstunde heute bis 19:00 Uhr", akutVorbei: false }],
    ["Montag nach Akut-Annahmeschluss", zp("2026-12-07", "18:45"), false, { zustand: "offen", akutVorbei: true }],
    ["Montag genau 19:00 Uhr", zp("2026-12-07", "19:00"), false, { zustand: "geschlossen", grund: "feierabend", zeile: "Nächste Sprechzeit: morgen, Dienstag, 8:00 Uhr (Labor ab 7:00 Uhr)" }],
    ["Dienstag 7:30 Uhr (Labor läuft)", zp("2026-12-08", "07:30"), false, { zustand: "spaeter", laborLaeuft: true }],
    ["Freitag 11:15 Uhr", zp("2026-12-04", "11:15"), false, { zustand: "offen", akutVorbei: true, zeile: "Sprechstunde heute bis 11:30 Uhr" }],
    ["Freitag nach der Sprechzeit", zp("2026-12-04", "12:00"), false, { zustand: "geschlossen", grund: "feierabend", zeile: "Nächste Sprechzeit: Montag, 14:00 Uhr" }],
    ["Samstag", zp("2026-12-05", "10:00"), false, { zustand: "geschlossen", grund: "wochenende", zeile: "Nächste Sprechzeit: Montag, 14:00 Uhr" }],
    ["Sonntag", zp("2026-12-06", "10:00"), false, { zustand: "geschlossen", grund: "wochenende", zeile: "Nächste Sprechzeit: morgen, Montag, 14:00 Uhr" }],
    ["1. Weihnachtsfeiertag (Freitag)", zp("2026-12-25", "10:00"), false, { zustand: "geschlossen", grund: "feiertag", grundText: "Heute ist Feiertag (1. Weihnachtsfeiertag).", zeile: "Nächste Sprechzeit: Montag, 14:00 Uhr" }],
    ["Neujahr 2027 (Freitag)", zp("2027-01-01", "09:00"), false, { zustand: "geschlossen", grund: "feiertag" }],
    ["Frauentag 2027 (Montag)", zp("2027-03-08", "15:00"), false, { zustand: "geschlossen", grund: "feiertag" }],
    ["Karfreitag 2027", zp("2027-03-26", "09:00"), false, { zustand: "geschlossen", grund: "feiertag", grundText: "Heute ist Feiertag (Karfreitag)." }],
    ["Ostermontag 2027", zp("2027-03-29", "15:00"), false, { zustand: "geschlossen", grund: "feiertag", zeile: "Nächste Sprechzeit: morgen, Dienstag, 8:00 Uhr (Labor ab 7:00 Uhr)" }],
    ["Christi Himmelfahrt 2027 (Donnerstag)", zp("2027-05-06", "15:00"), false, { zustand: "geschlossen", grund: "feiertag" }],
    ["Pfingstmontag 2027", zp("2027-05-17", "15:00"), false, { zustand: "geschlossen", grund: "feiertag" }],
    ["Tag der Deutschen Einheit 2028 (Dienstag)", zp("2028-10-03", "09:00"), false, { zustand: "geschlossen", grund: "feiertag" }],
    ["Urlaub (Beispiel zählt)", zp("2027-07-20", "10:00"), true, { zustand: "geschlossen", grund: "urlaub", zeile: "Nächste Sprechzeit: Montag, 2. August, 14:00 Uhr" }],
    ["Gleicher Tag, Beispiel-Urlaub zählt nicht", zp("2027-07-20", "10:00"), false, { zustand: "offen" }],
    ["Letzter Urlaubstag (Beispiel zählt)", zp("2027-07-30", "09:00"), true, { zustand: "geschlossen", grund: "urlaub" }]
  ];

  var ergebnisse = faelle.map(function (f) {
    var r = S.berechne(f[1], f[2]), soll = f[3], fehler = [];
    var ist = { zustand: r.zustand, grund: r.grund, titel: r.texte.titel, zeile: r.texte.zeile,
      grundText: r.texte.grund, akutVorbei: r.akutVorbei, laborLaeuft: r.laborLaeuft };
    Object.keys(soll).forEach(function (k) {
      if (ist[k] !== soll[k]) fehler.push(k + ': erwartet "' + soll[k] + '", erhalten "' + ist[k] + '"');
    });
    return { name: f[0], ok: !fehler.length, fehler: fehler, ist: ist };
  });

  /* Urlaubsliste: abgelaufene Urlaube verschwinden */
  function pruefe(name, bedingung) { ergebnisse.push({ name: name, ok: !!bedingung, fehler: bedingung ? [] : ["Bedingung nicht erfüllt"], ist: {} }); }
  var vorher = S.urlaube(zp("2027-07-01", "10:00"));
  var waehrend = S.urlaube(zp("2027-07-20", "10:00"));
  var danach = S.urlaube(zp("2027-07-31", "10:00"));
  pruefe("Urlaub vorher sichtbar und nicht aktiv", vorher.length === 1 && !vorher[0].aktiv);
  pruefe("Urlaub während des Zeitraums aktiv", waehrend.length === 1 && waehrend[0].aktiv);
  pruefe("Urlaub nach Ablauf ausgeblendet", danach.length === 0);

  /* Zeitzone Europe/Berlin (Winter- und Sommerzeit) */
  var w = S.berlinZeit(new Date("2026-12-04T22:30:00Z"));
  pruefe("Zeitzone Winterzeit: 22:30 UTC = 23:30 Uhr in Berlin", H.iso(w.datum) === "2026-12-04" && w.min === 23 * 60 + 30);
  var s = S.berlinZeit(new Date("2027-07-01T22:30:00Z"));
  pruefe("Zeitzone Sommerzeit: 22:30 UTC = 0:30 Uhr am Folgetag", H.iso(s.datum) === "2027-07-02" && s.min === 30);

  /* Wochenansicht */
  var wo = S.woche(zp("2026-12-05", "10:00"), false);
  pruefe("Wochenansicht am Samstag zeigt die nächste Woche ab Montag", wo.naechsteWoche && H.iso(wo.tage[0].datum) === "2026-12-07");
  var wf = S.woche(zp("2026-12-23", "10:00"), false);
  pruefe("Wochenansicht markiert Weihnachtsfeiertag am Freitag", wf.tage[4].grund === "feiertag");

  window.STATUS_TEST_ERGEBNISSE = ergebnisse;
})();
