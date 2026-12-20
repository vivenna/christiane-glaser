/*
 * Urlaubs-Hinweis (Popup) für alle Entwürfe
 * =========================================
 * Liest die Urlaube aus shared/js/praxis-daten.js und zeigt beim ersten Besuch
 * (pro Browser-Sitzung) einen Hinweis mit Zeitraum und Vertretung. Danach bleibt
 * unten rechts ein kleiner Knopf „Urlaub“, der den Hinweis wieder öffnet.
 *
 * Wann erscheint der Hinweis?
 *   - Urlaub läuft gerade oder beginnt in den nächsten 28 Tagen (echte Einträge),
 *   - oder der Eintrag ist mit beispiel: true markiert (nur für die Entwürfe,
 *     damit man das Popup ansehen kann). Beispiel-Einträge zeigen „Beispiel“.
 * Test: ?popup=1 zeigt den Hinweis immer, ?popup=0 nie.
 * Aussehen: in den css/stil.css der Entwürfe (Klassen .up-…).
 */
(function () {
  "use strict";
  var S = window.PraxisStatus;
  if (!S) return;
  var VORLAUF_TAGE = 28;
  var esc = S.hilfe.esc;

  function kandidat() {
    var jetzt = S.jetzt(), heute = jetzt.datum, liste = S.urlaube(jetzt);
    for (var i = 0; i < liste.length; i++) {
      var u = liste[i], bis = Math.round((u.von - heute) / 864e5);
      if (u.beispiel || u.aktiv || bis <= VORLAUF_TAGE) return u;
    }
    return null;
  }

  var u = kandidat();
  if (!u) return;
  var v = u.daten.vertretung;
  var key = "urlaub-popup-" + u.daten.von;
  var knopf = null;

  function tel(v) {
    return v.telefonLink ? '<a href="' + esc(v.telefonLink) + '">' + esc(v.telefon) + "</a>" : esc(v.telefon);
  }

  function oeffne() {
    if (document.querySelector(".up-overlay")) return;
    var html = '<div class="up-karte" role="dialog" aria-modal="true" aria-labelledby="up-titel">' +
      '<button class="up-x" type="button" aria-label="Schließen">&times;</button>' +
      '<p class="up-marke">Wichtiger Hinweis' + (u.beispiel ? ' <span class="marke-beispiel" data-platzhalter>Beispiel</span>' : "") + "</p>" +
      '<h2 class="up-titel" id="up-titel">' + (u.aktiv ? "Praxis im Urlaub" : "Urlaub und Vertretung") + "</h2>" +
      '<p class="up-zeit">' + esc(u.zeitraum) + "</p>" +
      '<p class="up-text">In dieser Zeit ist die Praxis geschlossen.</p>' +
      (v ? '<div class="up-vertretung"><p class="up-v-titel">Vertretung</p><p><strong>' + esc(v.name) + "</strong><br>" +
        esc(v.adresse) + "<br>Telefon: " + tel(v) + "</p></div>" : "") +
      '<button class="up-ok" type="button">Verstanden</button></div>';

    var o = document.createElement("div");
    o.className = "up-overlay";
    o.innerHTML = html;
    document.body.appendChild(o);
    /* Seite hinter dem Fenster nicht scrollen lassen, die Scrollleiste bleibt aber sichtbar */
    function sperre(e) { if (!e.target.closest(".up-karte")) e.preventDefault(); }
    o.addEventListener("wheel", sperre, { passive: false });
    o.addEventListener("touchmove", sperre, { passive: false });

    function zu() {
      o.classList.remove("up-sichtbar");
      document.removeEventListener("keydown", taste);
      setTimeout(function () { o.remove(); }, 250);
      if (knopf) knopf.focus();
    }
    function taste(e) {
      if (e.key === "Escape") zu();
      if (e.key === "Tab") { /* Fokus im Fenster halten */
        var f = o.querySelectorAll("button, a[href]"), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    o.querySelector(".up-x").addEventListener("click", zu);
    o.querySelector(".up-ok").addEventListener("click", zu);
    o.addEventListener("click", function (e) { if (e.target === o) zu(); });
    document.addEventListener("keydown", taste);
    requestAnimationFrame(function () { o.classList.add("up-sichtbar"); o.querySelector(".up-ok").focus(); });
    try { sessionStorage.setItem(key, "1"); } catch (e) {}
  }

  function start() {
    knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = "up-knopf";
    knopf.setAttribute("aria-label", "Hinweis zum Urlaub und zur Vertretung anzeigen");
    knopf.innerHTML = '<span class="up-punkt" aria-hidden="true"></span>Urlaub';
    knopf.addEventListener("click", oeffne);
    document.body.appendChild(knopf);
    var gesehen = false;
    try { gesehen = !!sessionStorage.getItem(key); } catch (e) {}
    if ((!gesehen || /[?&]popup=1/.test(location.search)) && !/[?&]popup=0/.test(location.search)) oeffne();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
