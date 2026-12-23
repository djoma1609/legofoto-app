/* Einstellungen der Netz-Fassung. Die App speichert nichts und braucht keine Anmeldung. */
window.APP_CONFIG = { IS_TEST: /-test(\/|$)/.test(location.pathname) };
(function () {
  var test = window.APP_CONFIG.IS_TEST;
  if (test) {
    document.title = "Test · " + document.title;
    var m = document.querySelector('link[rel="manifest"]'); if (m) m.href = "manifest-test.webmanifest";
    var t = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if (t) t.content = "Steine-Auto Test";
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (test) {
      var k = document.createElement("div"); k.id = "testKennzeichen"; k.textContent = "Test";
      document.body.appendChild(k);
    }
    var f = document.createElement("footer"); f.id = "netzFuss";
    f.textContent = "Privates Bastelprojekt, kein Produkt der LEGO Gruppe und nicht von ihr unterstützt. LEGO und Speed Champions sind Marken der LEGO Gruppe. Deine Fotos bleiben auf deinem Gerät und werden nirgends hochgeladen.";
    document.body.appendChild(f);
  });
  if ("serviceWorker" in navigator) window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
})();
