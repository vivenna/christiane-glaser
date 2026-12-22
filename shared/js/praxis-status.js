/*
 * Status-Logik für alle Entwürfe („Jetzt geöffnet“, „Nächste Sprechzeit“, Urlaub)
 * ===========================================================================
 * Benötigt vorher: shared/js/praxis-daten.js
 *
 * Alle Berechnungen erfolgen in der Zeitzone Europe/Berlin. Berücksichtigt werden
 * Wochenende, gesetzliche Feiertage in Berlin, Urlaub und einzelne Schließtage.
 *
 * Testmodus (nur zum Ausprobieren, z. B. bei der Vorstellung der Entwürfe):
 *   seite.html?jetzt=2026-12-08T09:30      simulierte Uhrzeit (Berliner Ortszeit)
 *   seite.html?jetzt=2027-07-20T10:00&beispiel=1
 *                                          Beispiel-Urlaub zählt für den Status
 *
 * Elemente im HTML werden über data-praxis="…" befüllt (siehe bind()).
 * Das HTML enthält jeweils einen sinnvollen Text für Besuche ohne JavaScript.
 */
(function () {
  "use strict";

  var DATEN = window.PRAXIS_DATEN;
  var TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var TAGE_KURZ = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli",
    "August", "September", "Oktober", "November", "Dezember"];
  var TAG_MS = 864e5;

  /* ---------- Datum und Uhrzeit (reine Kalenderdaten als UTC-Date) ---------- */

  function datum(j, m, t) { return new Date(Date.UTC(j, m - 1, t)); }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function ausIso(s) { var p = s.split("-"); return datum(+p[0], +p[1], +p[2]); }
  function plusTage(d, n) { return new Date(d.getTime() + n * TAG_MS); }
  function tageZwischen(a, b) { return Math.round((b.getTime() - a.getTime()) / TAG_MS); }
  function minuten(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1]); }
  function uhr(hhmm) { var p = hhmm.split(":"); return (+p[0]) + ":" + p[1]; }

  /** Aktuelle Berliner Ortszeit als { datum, min } */
  function berlinZeit(date) {
    var f = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    });
    var p = {};
    f.formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
    return { datum: datum(+p.year, +p.month, +p.day), min: ((+p.hour) % 24) * 60 + (+p.minute) };
  }

  /** Liest ?jetzt=JJJJ-MM-TTTHH:MM (Testmodus) */
  function testZeit() {
    var m = /[?&]jetzt=(\d{4})-(\d{2})-(\d{2})(?:T(\d{1,2})(?::|%3A)(\d{2}))?/.exec(window.location.search);
    if (!m) return null;
    return { datum: datum(+m[1], +m[2], +m[3]), min: (+(m[4] || 9)) * 60 + (+(m[5] || 0)), test: true };
  }
  function beispielImStatus() { return /[?&]beispiel=1/.test(window.location.search); }

  /* ---------- Feiertage Berlin ---------- */

  function ostersonntag(j) {
    var a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      monat = Math.floor((h + l - 7 * m + 114) / 31), tag = ((h + l - 7 * m + 114) % 31) + 1;
    return datum(j, monat, tag);
  }

  var feiertagCache = {};
  function feiertage(j) {
    if (feiertagCache[j]) return feiertagCache[j];
    var o = ostersonntag(j), liste = {};
    function fest(m, t, name) { liste[iso(datum(j, m, t))] = name; }
    function beweglich(n, name) { liste[iso(plusTage(o, n))] = name; }
    fest(1, 1, "Neujahr");
    if (j >= 2019) fest(3, 8, "Internationaler Frauentag");
    beweglich(-2, "Karfreitag");
    beweglich(1, "Ostermontag");
    fest(5, 1, "Tag der Arbeit");
    if (j === 2020 || j === 2025) fest(5, 8, "Tag der Befreiung");
    beweglich(39, "Christi Himmelfahrt");
    beweglich(50, "Pfingstmontag");
    fest(10, 3, "Tag der Deutschen Einheit");
    fest(12, 25, "1. Weihnachtsfeiertag");
    fest(12, 26, "2. Weihnachtsfeiertag");
    feiertagCache[j] = liste;
    return liste;
  }
  function feiertag(d) { return feiertage(d.getUTCFullYear())[iso(d)] || null; }

  /* ---------- Urlaub und Tagesinfo ---------- */

  function urlaubAm(key, mitBeispiel) {
    var u = DATEN.urlaube || [];
    for (var i = 0; i < u.length; i++) {
      if ((mitBeispiel || !u[i].beispiel) && u[i].von <= key && key <= u[i].bis) return u[i];
    }
    return null;
  }
  function schliesstagAm(key) {
    var s = DATEN.schliesstage || [];
    for (var i = 0; i < s.length; i++) if (s[i].datum === key) return s[i];
    return null;
  }

  /**
   * Infos zu einem Kalendertag:
   * { datum, iso, wochentag, sz (Sprechzeit oder null), regulaer, grund, feiertag, urlaub }
   * grund: null | "feiertag" | "urlaub" | "schliesstag" | "wochenende" | "keine"
   */
  function tagInfo(d, mitBeispiel) {
    var key = iso(d), w = d.getUTCDay();
    var regulaer = DATEN.sprechzeiten[w] || null;
    var info = { datum: d, iso: key, wochentag: w, sz: null, regulaer: regulaer,
      grund: null, feiertag: null, urlaub: null, schliesstag: null };
    var ft = feiertag(d), u = urlaubAm(key, mitBeispiel), st = schliesstagAm(key);
    if (ft && regulaer) { info.grund = "feiertag"; info.feiertag = ft; }
    else if (u && regulaer) { info.grund = "urlaub"; info.urlaub = u; }
    else if (st && regulaer) { info.grund = "schliesstag"; info.schliesstag = st; }
    else if (!regulaer) { info.grund = (w === 0 || w === 6) ? "wochenende" : "keine"; info.feiertag = ft; }
    else info.sz = regulaer;
    return info;
  }

  function naechsterSprechtag(abDatum, mitBeispiel) {
    for (var i = 0; i < 400; i++) {
      var t = tagInfo(plusTage(abDatum, i), mitBeispiel);
      if (t.sz) return t;
    }
    return null;
  }

  /* ---------- Formatierung ---------- */

  var format = {
    uhr: uhr,
    spanne: function (sz) { return uhr(sz.von) + " – " + uhr(sz.bis) + " Uhr"; },
    datum: function (d, o) {
      o = o || {};
      var s = d.getUTCDate() + ". " + MONATE[d.getUTCMonth()];
      if (o.jahr) s += " " + d.getUTCFullYear();
      if (o.wochentag !== false) s = (o.kurz ? TAGE_KURZ[d.getUTCDay()] + "., " : TAGE[d.getUTCDay()] + ", ") + s;
      return s;
    },
    datumKurz: function (d) {
      return ("0" + d.getUTCDate()).slice(-2) + "." + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "." + d.getUTCFullYear();
    },
    /** „heute“, „morgen“ oder „Montag, 7. Dezember“ */
    relativ: function (d, heute) {
      var n = tageZwischen(heute, d);
      if (n === 0) return "heute";
      if (n === 1) return "morgen, " + TAGE[d.getUTCDay()];
      if (n < 7) return TAGE[d.getUTCDay()];
      return format.datum(d);
    },
    zeitraum: function (vonIso, bisIso) {
      var v = ausIso(vonIso), b = ausIso(bisIso);
      var gleichesJahr = v.getUTCFullYear() === b.getUTCFullYear();
      return format.datum(v, { jahr: !gleichesJahr }) + " bis " + format.datum(b, { jahr: true });
    },
    tage: TAGE, tageKurz: TAGE_KURZ, monate: MONATE
  };

  /* ---------- Hauptberechnung ---------- */

  function jetzt() { return testZeit() || berlinZeit(new Date()); }

  /**
   * Berechnet den Status zu einem Zeitpunkt ({ datum, min }, Berliner Ortszeit).
   * Ergebnis: { zustand: "offen" | "spaeter" | "geschlossen", grund, heute, naechste, akutVorbei, texte }
   */
  function berechne(zeitpunkt, mitBeispiel) {
    var j = zeitpunkt || jetzt();
    if (mitBeispiel === undefined) mitBeispiel = beispielImStatus();
    var heute = tagInfo(j.datum, mitBeispiel);
    var r = { jetzt: j, heute: heute, zustand: "geschlossen", grund: heute.grund,
      naechste: null, akutVorbei: false, laborLaeuft: false };

    if (heute.sz) {
      var von = minuten(heute.sz.von), bis = minuten(heute.sz.bis);
      if (j.min < von) {
        r.zustand = "spaeter"; r.naechste = heute;
        r.laborLaeuft = !!heute.sz.laborAb && j.min >= minuten(heute.sz.laborAb);
      } else if (j.min < bis) {
        r.zustand = "offen";
        r.akutVorbei = j.min >= minuten(heute.sz.akutBis);
      } else {
        r.grund = "feierabend";
      }
    }
    if (r.zustand === "geschlossen") r.naechste = naechsterSprechtag(plusTage(j.datum, 1), mitBeispiel);
    if (r.zustand === "offen") r.danach = naechsterSprechtag(plusTage(j.datum, 1), mitBeispiel);
    r.imUrlaub = !!urlaubAm(iso(j.datum), mitBeispiel);
    r.texte = texte(r);
    return r;
  }

  function texte(r) {
    var h = r.heute, t = { titel: "", zeile: "", akut: "", grund: "", kurz: "", naechste: "" };
    var n = r.naechste;
    var naechsteText = n ? format.relativ(n.datum, h.datum) + ", " + uhr(n.sz.von) + " Uhr" : "";
    if (n && n.sz.laborAb && r.zustand !== "spaeter") naechsteText += " (Labor ab " + uhr(n.sz.laborAb) + " Uhr)";

    if (r.zustand === "offen") {
      t.titel = "Jetzt geöffnet";
      t.zeile = "Sprechstunde heute bis " + uhr(h.sz.bis) + " Uhr";
      t.akut = r.akutVorbei
        ? "Für die Akutsprechstunde ist es heute zu spät (bis " + uhr(h.sz.akutBis) + " Uhr). Bitte rufen Sie an."
        : "Akutsprechstunde: bitte bis spätestens " + uhr(h.sz.akutBis) + " Uhr kommen.";
      t.kurz = "Geöffnet bis " + uhr(h.sz.bis) + " Uhr";
    } else if (r.zustand === "spaeter") {
      t.titel = "Heute ab " + uhr(h.sz.von) + " Uhr geöffnet";
      t.zeile = "Sprechstunde heute " + format.spanne(h.sz);
      if (h.sz.laborAb) t.zeile += r.laborLaeuft ? " · Labor seit " + uhr(h.sz.laborAb) + " Uhr" : " · Labor ab " + uhr(h.sz.laborAb) + " Uhr";
      t.akut = "Akutsprechstunde: bitte bis spätestens " + uhr(h.sz.akutBis) + " Uhr kommen.";
      t.kurz = "Heute ab " + uhr(h.sz.von) + " Uhr geöffnet";
    } else {
      t.titel = "Jetzt geschlossen";
      if (r.grund === "feiertag") t.grund = "Heute ist Feiertag (" + h.feiertag + ").";
      else if (r.grund === "urlaub") t.grund = "Die Praxis ist im Urlaub bis " + format.datum(ausIso(h.urlaub.bis)) + "." + (h.urlaub.beispiel ? " (Beispiel)" : "");
      else if (r.grund === "schliesstag") t.grund = "Die Praxis ist heute geschlossen" + (h.schliesstag.grund ? " (" + h.schliesstag.grund + ")." : ".");
      else if (r.grund === "wochenende") t.grund = "Am Wochenende ist keine Sprechstunde.";
      else if (r.grund === "feierabend") t.grund = "Die Sprechstunde ist für heute beendet.";
      else t.grund = "Heute ist keine Sprechstunde.";
      t.zeile = n ? "Nächste Sprechzeit: " + naechsteText : "";
      t.kurz = r.imUrlaub ? "Geschlossen · Urlaub"
        : n ? "Geschlossen · wieder " + format.relativ(n.datum, h.datum) + ", " + uhr(n.sz.von) + " Uhr" : "Geschlossen";
    }
    t.naechste = naechsteText;
    return t;
  }

  /** Laufende und kommende Urlaube (abgelaufene fallen weg), sortiert */
  function urlaube(zeitpunkt) {
    var key = iso((zeitpunkt || jetzt()).datum);
    return (DATEN.urlaube || [])
      .filter(function (u) { return u.bis >= key; })
      .sort(function (a, b) { return a.von < b.von ? -1 : 1; })
      .map(function (u) {
        return { daten: u, aktiv: u.von <= key, beispiel: !!u.beispiel,
          zeitraum: format.zeitraum(u.von, u.bis), von: ausIso(u.von), bis: ausIso(u.bis) };
      });
  }

  /** Montag bis Freitag der aktuellen Woche (am Wochenende: der nächsten Woche) */
  function woche(zeitpunkt, mitBeispiel) {
    var j = zeitpunkt || jetzt();
    if (mitBeispiel === undefined) mitBeispiel = beispielImStatus();
    var w = j.datum.getUTCDay();
    var naechste = (w === 0 || w === 6);
    var montag = plusTage(j.datum, naechste ? (w === 6 ? 2 : 1) : 1 - w);
    var tage = [];
    for (var i = 0; i < 5; i++) {
      var t = tagInfo(plusTage(montag, i), mitBeispiel);
      var diff = tageZwischen(j.datum, t.datum);
      t.istHeute = diff === 0;
      t.vergangen = diff < 0 || (diff === 0 && t.sz && j.min >= minuten(t.sz.bis));
      tage.push(t);
    }
    return { titel: naechste ? "Nächste Woche" : "Diese Woche", naechsteWoche: naechste, tage: tage };
  }

  /* ---------- Ausgabe ins HTML ---------- */

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var MARKE_BEISPIEL = '<span class="marke-beispiel" data-platzhalter>Beispiel</span>';

  function telefonHtml(v) {
    return v.telefonLink
      ? '<a href="' + esc(v.telefonLink) + '">' + esc(v.telefon) + "</a>"
      : esc(v.telefon);
  }

  /** Urlaub als HTML. variante: "voll" (mit Vertretung) oder "kurz" (eine Zeile) */
  function urlaubHtml(liste, variante, max) {
    if (max) liste = liste.slice(0, max);
    if (!liste.length) return '<p class="urlaub-keiner">Zurzeit ist kein Urlaub geplant.</p>';
    if (variante === "kurz") {
      var u = liste[0], v = u.daten.vertretung;
      return '<p class="urlaub-kurz' + (u.aktiv ? " ist-aktiv" : "") + '">' +
        (u.beispiel ? MARKE_BEISPIEL + " " : "") +
        '<span class="urlaub-zeitraum">' + esc(u.zeitraum) + "</span>" +
        (v ? '<span class="urlaub-vertretung-kurz">Vertretung: ' + esc(v.name) + ", Tel. " + telefonHtml(v) + "</span>" : "") +
        "</p>";
    }
    return '<ul class="urlaub-liste" role="list">' + liste.map(function (u) {
      var v = u.daten.vertretung;
      return '<li class="urlaub-eintrag' + (u.aktiv ? " ist-aktiv" : "") + (u.beispiel ? " ist-beispiel" : "") + '">' +
        '<p class="urlaub-kopf">' + (u.beispiel ? MARKE_BEISPIEL + " " : "") +
        (u.aktiv ? '<span class="urlaub-status">Aktuell</span>' : '<span class="urlaub-status">Geplant</span>') + "</p>" +
        '<p class="urlaub-zeitraum">' + esc(u.zeitraum) + "</p>" +
        '<p class="urlaub-info">In dieser Zeit ist die Praxis geschlossen.</p>' +
        (v ? '<div class="urlaub-vertretung"><p class="urlaub-vertretung-titel">Vertretung</p>' +
          "<p>" + esc(v.name) + "<br>" + esc(v.adresse) + "<br>Telefon: " + telefonHtml(v) + "</p></div>" : "") +
        "</li>";
    }).join("") + "</ul>";
  }

  function setzeText(el, text) {
    el.textContent = text;
    el.hidden = !text;
  }

  function bind(wurzel) {
    wurzel = wurzel || document;
    var j = jetzt(), r = berechne(j), u = urlaube(j);
    document.documentElement.classList.add("js-status");

    var felder = wurzel.querySelectorAll("[data-praxis]");
    for (var i = 0; i < felder.length; i++) {
      var el = felder[i], art = el.getAttribute("data-praxis");
      switch (art) {
        case "status": el.setAttribute("data-zustand", r.zustand); break;
        case "status-titel": setzeText(el, r.texte.titel); break;
        case "status-zeile": setzeText(el, r.texte.zeile); break;
        case "status-akut": setzeText(el, r.texte.akut); break;
        case "status-grund": setzeText(el, r.texte.grund); break;
        case "status-kurz": setzeText(el, r.texte.kurz); break;
        case "heute-datum": setzeText(el, format.datum(j.datum)); break;
        case "heute-wochentag": setzeText(el, TAGE[j.datum.getUTCDay()]); break;
        case "heute-zeit":
          setzeText(el, r.heute.sz ? format.spanne(r.heute.sz)
            : r.heute.feiertag ? "Feiertag, geschlossen"
            : r.heute.urlaub ? "Urlaub, geschlossen"
            : "keine Sprechstunde");
          break;
        case "urlaub-titel":
          setzeText(el, !u.length ? "Urlaub" : u[0].aktiv ? "Praxis im Urlaub" : "Nächster Urlaub");
          break;
        case "urlaub":
          el.innerHTML = urlaubHtml(u, el.getAttribute("data-variante") || "voll", +(el.getAttribute("data-max") || 0));
          break;
      }
    }

    /* Heutigen Tag in Tabellen und Listen markieren (Text + Klasse, nicht nur Farbe) */
    var zeilen = wurzel.querySelectorAll("[data-tag]");
    for (var k = 0; k < zeilen.length; k++) {
      var z = zeilen[k], istHeute = +z.getAttribute("data-tag") === j.datum.getUTCDay();
      z.classList.toggle("ist-heute", istHeute);
      if (istHeute) z.setAttribute("aria-current", "date"); else z.removeAttribute("aria-current");
      var ziel = z.querySelector("[data-heute-marke]");
      if (ziel && istHeute && !ziel.querySelector(".marke-heute")) {
        ziel.insertAdjacentHTML("beforeend", ' <span class="marke-heute">heute</span>');
      }
    }

    if (j.test && !document.getElementById("testmodus-hinweis")) {
      var p = document.createElement("p");
      p.id = "testmodus-hinweis";
      p.setAttribute("style", "margin:0;padding:.5rem 1rem;background:#FFF4CE;color:#3D2F00;font:600 16px/1.4 system-ui,sans-serif;text-align:center;border-bottom:2px solid #8A6D00");
      p.textContent = "Testmodus: simulierte Zeit " + format.datum(j.datum, { jahr: true }) + ", " +
        Math.floor(j.min / 60) + ":" + ("0" + (j.min % 60)).slice(-2) + " Uhr" +
        (beispielImStatus() ? " · Beispiel-Urlaub zählt für den Status" : "");
      document.body.insertBefore(p, document.body.firstChild);
    }

    /* Entwurfsspezifische Skripte können hierauf reagieren */
    var ev;
    try { ev = new CustomEvent("praxisstatus", { detail: r }); }
    catch (e) { ev = document.createEvent("CustomEvent"); ev.initCustomEvent("praxisstatus", false, false, r); }
    document.dispatchEvent(ev);
    return r;
  }

  window.PraxisStatus = {
    daten: DATEN,
    jetzt: jetzt,
    berlinZeit: berlinZeit,
    berechne: berechne,
    tagInfo: tagInfo,
    urlaube: urlaube,
    urlaubHtml: urlaubHtml,
    woche: woche,
    feiertage: feiertage,
    format: format,
    hilfe: { datum: datum, iso: iso, ausIso: ausIso, plusTage: plusTage, minuten: minuten, esc: esc },
    bind: bind
  };

  function start() {
    bind();
    if (!testZeit()) {
      /* Status jede Minute still aktualisieren (keine Animation) */
      setInterval(function () { bind(); }, 60000);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
