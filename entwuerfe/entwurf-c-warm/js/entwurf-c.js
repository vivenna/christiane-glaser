/*
 * Entwurf C – „Unsere Sprechzeiten“
 * Die regulären Zeiten stehen fest im HTML. Dieses Skript ersetzt sie nur an
 * Tagen mit Feiertag, Urlaub oder Schließtag durch „geschlossen“.
 */
(function () {
  "use strict";
  var S = window.PraxisStatus;
  if (!S || !document.querySelector(".tagesliste")) return;

  document.addEventListener("praxisstatus", function (e) {
    var w = S.woche(e.detail.jetzt), esc = S.hilfe.esc;
    var titel = document.getElementById("woche-titel");
    titel.textContent = w.naechsteWoche ? "Sprechzeiten nächste Woche" : "Sprechzeiten diese Woche";
    w.tage.forEach(function (t) {
      var li = document.querySelector('.tagesliste [data-tag="' + t.wochentag + '"]');
      if (!li) return;
      var zeit = li.querySelector(".tag-zeit");
      if (!zeit.hasAttribute("data-regulaer")) zeit.setAttribute("data-regulaer", zeit.innerHTML);
      li.classList.toggle("ist-zu", !t.sz);
      if (t.sz) { zeit.innerHTML = zeit.getAttribute("data-regulaer"); return; }
      var grund = t.grund === "feiertag" ? t.feiertag
        : t.grund === "urlaub" ? "Urlaub" + (t.urlaub.beispiel ? " (Beispiel)" : "")
        : (t.schliesstag && t.schliesstag.grund) || "";
      zeit.innerHTML = "<strong>geschlossen</strong> <span>" + esc(grund) + "</span>";
    });
  });
})();
