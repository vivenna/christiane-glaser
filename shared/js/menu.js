/*
 * Vollbild-Menü für schmale Bildschirme (alle Entwürfe)
 * Erwartet: <button data-menu-knopf aria-controls="ID" aria-expanded="false">…<span data-menu-text>Menü</span></button>
 *           <nav id="ID"> … (innerhalb von <header class="kopf">)
 * Der Kopf bleibt sichtbar, das Menü bedeckt alles darunter. Die Unterkante des
 * Kopfes steht dafür in der CSS-Variable --menu-oben.
 * Ohne JavaScript bleibt das Menü sichtbar (Klasse "js-menu" fehlt dann).
 */
(function () {
  "use strict";
  var wurzel = document.documentElement;
  wurzel.classList.add("js-menu");
  var knopf = document.querySelector("[data-menu-knopf]");
  var menue = knopf && document.getElementById(knopf.getAttribute("aria-controls"));
  var kopf = knopf && knopf.closest(".kopf");
  if (!menue || !kopf) return;
  var text = knopf.querySelector("[data-menu-text]");

  function istOffen() { return knopf.getAttribute("aria-expanded") === "true"; }
  function messe() {
    wurzel.style.setProperty("--menu-oben", Math.max(0, kopf.getBoundingClientRect().bottom) + "px");
  }
  function setze(offen) {
    knopf.setAttribute("aria-expanded", offen ? "true" : "false");
    if (text) text.textContent = offen ? "Schließen" : "Menü";
    menue.classList.toggle("ist-offen", offen);
    wurzel.classList.toggle("menu-offen", offen);
    /* Verdeckte Inhalte sind bei offenem Menü auch per Tastatur nicht erreichbar */
    Array.prototype.forEach.call(document.querySelectorAll("main, .fuss, .schnellleiste"), function (el) {
      el.inert = offen;
    });
    if (offen) { messe(); menue.scrollTop = 0; }
  }

  knopf.addEventListener("click", function () { setze(!istOffen()); });
  menue.addEventListener("click", function (e) {
    if (istOffen() && e.target.closest("a")) setze(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && istOffen()) { setze(false); knopf.focus(); }
  });
  window.addEventListener("resize", function () {
    if (!istOffen()) return;
    if (getComputedStyle(knopf).display === "none") setze(false); else messe();
  });
  /* Zurück-Taste: Seite nicht mit offenem Menü wieder anzeigen */
  window.addEventListener("pagehide", function () { if (istOffen()) setze(false); });
})();
