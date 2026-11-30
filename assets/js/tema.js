/* Giorno e notte, come l'iPhone in automatico: tema chiaro dall'alba al tramonto di Pietrasanta,
   scuro di notte. Gira nel <head>, prima che la pagina si veda, così non lampeggia.
   Per provarlo a qualsiasi ora: ?tema=giorno oppure ?tema=notte nell'indirizzo. */
(function () {
  var LAT = 43.96, LON = 10.23; // Pietrasanta
  var GRADI = Math.PI / 180;
  var html = document.documentElement;
  var forzato = (location.search.match(/[?&]tema=(giorno|notte)/) || [])[1];

  // alba e tramonto del giorno di "d" (equazione dell'alba, precisa a un paio di minuti)
  function sole(d) {
    // giorni dal 1° gennaio 2000, contati a mezzogiorno del giorno di oggi (non del momento: dopo pranzo passerebbe a domani)
    var mezzogiorno = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
    var n = Math.round(mezzogiorno.getTime() / 864e5 + 2440587.5 - 2451545);
    var j = n - LON / 360;
    var m = (357.5291 + 0.98560028 * j) % 360;
    var c = 1.9148 * Math.sin(m * GRADI) + 0.02 * Math.sin(2 * m * GRADI) + 0.0003 * Math.sin(3 * m * GRADI);
    var l = (m + c + 180 + 102.9372) % 360;
    var mezzodi = 2451545 + j + 0.0053 * Math.sin(m * GRADI) - 0.0069 * Math.sin(2 * l * GRADI);
    var decl = Math.asin(Math.sin(l * GRADI) * Math.sin(23.4397 * GRADI));
    var w = Math.acos((Math.sin(-0.833 * GRADI) - Math.sin(LAT * GRADI) * Math.sin(decl)) / (Math.cos(LAT * GRADI) * Math.cos(decl))) / GRADI;
    var data = function (jd) { return new Date((jd - 2440587.5) * 864e5); };
    return { alba: data(mezzodi - w / 360), tramonto: data(mezzodi + w / 360) };
  }

  function aggiorna() {
    var ora = new Date(), s = sole(ora);
    var tema = forzato || (ora >= s.alba && ora < s.tramonto ? 'giorno' : 'notte');
    if (html.dataset.tema === tema) return;
    html.dataset.tema = tema;
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = tema === 'giorno' ? '#F4EDE0' : '#1F3A2D';
  }

  aggiorna();
  // se la pagina resta aperta, cambia da sola all'alba e al tramonto
  setInterval(aggiorna, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) aggiorna(); });
})();
