/* GameMonetize SDK. Loaded by the game page only.
   Stays OFF until you paste the Game ID confirmed in your GameMonetize dashboard. */
(function () {
  var GAME_ID = "YOUR_CONFIRMED_GAME_ID";
  if (GAME_ID === "YOUR_CONFIRMED_GAME_ID") return;

  window.SDK_OPTIONS = {
    gameId: GAME_ID,
    onEvent: function (a) {
      switch (a.name) {
        case "SDK_GAME_PAUSE": window.LockBreaker && window.LockBreaker.pause(); break;
        case "SDK_GAME_START": window.LockBreaker && window.LockBreaker.resume(); break;
        case "SDK_READY": break;
        case "SDK_REWARDED_GRANTED": break; /* the game has no rewarded feature */
      }
    }
  };
  (function (a, b, c) {
    var d = a.getElementsByTagName(b)[0];
    a.getElementById(c) || (a = a.createElement(b), a.id = c, a.src = "https://api.gamemonetize.com/sdk.js", d.parentNode.insertBefore(a, d));
  })(document, "script", "gamemonetize-sdk");
})();
