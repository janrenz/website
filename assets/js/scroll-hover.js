/* Geraete ohne Maus (Handy, Tablet): Der Hover-Zustand der Titelbilder
   wird beim Scrollen ausgeloest. Ein Bild "wacht auf", solange es durch das
   mittlere Band des Bildschirms laeuft
   (nicht bei "Bewegung reduzieren") (Klasse .jr-in-view, im CSS wie
   :hover behandelt). Der Avatar zwinkert ab und zu, solange er sichtbar ist. */
(function () {
  if (!window.matchMedia || !window.matchMedia("(hover: none)").matches) return;
  /* Bewegung reduzieren: keine Scroll-Animation, kein Zwinkern. */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  var targets = document.querySelectorAll(".jr-card-link, .jr-article-hero, .jr-article-link");
  if (targets.length) {
    var band = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          entries[i].target.classList.toggle("jr-in-view", entries[i].isIntersecting);
        }
      },
      { rootMargin: "-35% 0px -35% 0px" }
    );
    for (var i = 0; i < targets.length; i++) band.observe(targets[i]);
  }

  var intro = document.querySelector(".jr-intro");
  if (intro) {
    var timer = null;
    var wink = function () {
      intro.classList.add("jr-in-view");
      setTimeout(function () { intro.classList.remove("jr-in-view"); }, 1400);
    };
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (visible && !timer) {
        setTimeout(wink, 900);
        timer = setInterval(wink, 6000);
      } else if (!visible && timer) {
        clearInterval(timer);
        timer = null;
      }
    }, { threshold: 0.6 }).observe(intro);
  }
})();
