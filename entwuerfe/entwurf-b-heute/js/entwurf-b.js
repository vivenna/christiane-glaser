/*
 * Entwurf B – Statusaussage, Wochenliste und dezente Bewegung
 *
 * 1. Dezente Bewegung: Bereiche blenden beim ersten Erscheinen sanft ein,
 *    die Kopfzeile bekommt beim Scrollen einen Schatten. Nichts läuft
 *    automatisch oder in Schleife. Bei „Bewegung reduzieren“ passiert nichts.
 * 2. Große Statusaussage auf der Startseite („Jetzt geschlossen. Wieder …“).
 * 3. Wochenliste: Feiertage und Urlaub der Woche als „geschlossen“.
 * Ohne JavaScript bleiben die regulären Zeiten aus dem HTML lesbar.
 */
(function () {
  "use strict";

  /* ---------- 1. Dezente Bewegung ---------- */
  var ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var elemente = document.querySelectorAll("[data-reveal]");
  if (!ruhig && "IntersectionObserver" in window && elemente.length) {
    document.documentElement.classList.add("js-anim");
    var beobachter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("ist-sichtbar"); beobachter.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    Array.prototype.forEach.call(elemente, function (el) { beobachter.observe(el); });
  }
  var kopf = document.querySelector(".kopf");
  if (kopf) {
    var pruefe = function () { kopf.classList.toggle("ist-gescrollt", window.scrollY > 8); };
    window.addEventListener("scroll", pruefe, { passive: true });
    pruefe();
  }

  var S = window.PraxisStatus;
  if (!S) return;
  var uhr = S.format.uhr, esc = S.hilfe.esc;

  function wann(t, heute) {
    var n = Math.round((t.datum - heute) / 864e5);
    if (n === 1) return "morgen";
    if (n < 7) return "am " + S.format.tage[t.datum.getUTCDay()];
    return "am " + S.format.datum(t.datum, { wochentag: false });
  }
  function setze(sel, html) {
    var el = document.querySelector(sel);
    if (el) el.innerHTML = html;
  }

  /* ---------- 2. Statusaussage ---------- */
  function aussage(r) {
    var h = r.heute, n = r.naechste, z1, z2;
    if (r.zustand === "offen") {
      z1 = "Jetzt geöffnet.";
      z2 = "Sprechstunde bis " + uhr(h.sz.bis) + " Uhr.";
    } else if (r.zustand === "spaeter") {
      z1 = "Heute ab " + uhr(h.sz.von) + " Uhr.";
      z2 = "Sprechstunde " + uhr(h.sz.von) + "–" + uhr(h.sz.bis) + " Uhr" + (h.sz.laborAb ? ", Labor ab " + uhr(h.sz.laborAb) + " Uhr." : ".");
    } else {
      z1 = r.grund === "feiertag" ? "Heute Feiertag." : r.grund === "urlaub" ? "Praxis im Urlaub." : "Jetzt geschlossen.";
      z2 = n ? "Wieder " + wann(n, h.datum) + " ab " + uhr(n.sz.von) + " Uhr." : "";
    }
    setze('[data-b="zeile1"]', esc(z1));
    setze('[data-b="zeile2"]', esc(z2));

    var u = S.urlaube(r.jetzt)[0];
    if (u) {
      var v = u.von, b = u.bis;
      var kurz = v.getUTCDate() + "." + (v.getUTCMonth() + 1) + ".–" + b.getUTCDate() + "." + (b.getUTCMonth() + 1) + "." + b.getUTCFullYear();
      setze('[data-b="urlaub"]', (u.beispiel ? '<span class="marke-beispiel" data-platzhalter>Beispiel</span> ' : "") + '<span style="white-space:nowrap">' + esc(kurz) + "</span>");
    } else {
      setze('[data-b="urlaub"]', "keiner geplant");
    }
  }

  /* ---------- 3. Wochenliste ---------- */
  /* Reguläre Zeiten stehen im HTML. Nur Ausnahmen (Feiertag, Urlaub) werden ersetzt. */
  function wochenliste(r) {
    if (!document.querySelector(".wochenliste")) return;
    var w = S.woche(r.jetzt);
    setze(".woche-titel-text", w.naechsteWoche ? "nächste Woche" : "diese Woche");
    w.tage.forEach(function (t) {
      var li = document.querySelector('.wochenliste [data-tag="' + t.wochentag + '"]');
      if (!li) return;
      var zeit = li.querySelector(".wt-zeit");
      if (!zeit.hasAttribute("data-regulaer")) zeit.setAttribute("data-regulaer", zeit.innerHTML);
      li.classList.toggle("ist-zu", !t.sz);
      if (t.sz) { zeit.innerHTML = zeit.getAttribute("data-regulaer"); return; }
      var grund = t.grund === "feiertag" ? t.feiertag
        : t.grund === "urlaub" ? "Urlaub" + (t.urlaub.beispiel ? " (Beispiel)" : "")
        : (t.schliesstag && t.schliesstag.grund) || "";
      zeit.innerHTML = "geschlossen" + (grund ? " <small>" + esc(grund) + "</small>" : "");
    });
  }

  document.addEventListener("praxisstatus", function (e) {
    aussage(e.detail);
    wochenliste(e.detail);
  });
})();
