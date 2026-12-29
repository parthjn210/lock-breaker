```javascript
(function () {
  var GAME_ID = "xxykwlo39zktl04sp9nvgjiztyc8i53a";

  window.SDK_OPTIONS = {
    gameId: GAME_ID,
    onEvent: function (event) {
      switch (event.name) {
        case "SDK_GAME_PAUSE":
          if (window.LockBreaker && window.LockBreaker.pause) {
            window.LockBreaker.pause();
          }
          break;

        case "SDK_GAME_START":
          if (window.LockBreaker && window.LockBreaker.resume) {
            window.LockBreaker.resume();
          }
          break;

        case "SDK_READY":
          console.log("GameMonetize SDK ready");
          break;
      }
    }
  };

  var script = document.createElement("script");
  script.src = "https://api.gamemonetize.com/sdk.js";
  script.id = "gamemonetize-sdk";
  document.head.appendChild(script);
})();
```
