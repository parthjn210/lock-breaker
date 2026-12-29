(function () {
  var stage = document.getElementById("stage");
  function load() {
    if (stage.querySelector("iframe")) return;
    var f = document.createElement("iframe");
    f.src = "game/index.html"; f.title = "Lock Breaker game";
    f.allow = "autoplay; clipboard-write";
    stage.replaceChildren(f);
  }
  document.getElementById("start").addEventListener("click", load);
  document.getElementById("play-now").addEventListener("click", function (e) {
    if (window.matchMedia("(max-width: 600px)").matches) return; /* phones: full-screen game page */
    e.preventDefault(); load();
    document.getElementById("play").scrollIntoView();
  });
})();
