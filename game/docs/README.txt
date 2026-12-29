LOCK BREAKER  -  version 1.0.0.0
Crack the code. Open the lock. Climb the map.

EVERYTHING IS IN THIS ONE FOLDER (lock-breaker/)
  index.html            The game page (open this to play)
  runner.js             The game code that index.html loads
  game.js               An identical copy of runner.js (same code, other name)
  manifest.webmanifest  Lets phones "Add to Home Screen" as a portrait app
  icons/                Favicon and app icons used by the game
  assets/               Artwork and media for store pages (not needed to play)
    icons/       Game icon 512, 256, 128 px and icon.svg
    images/      Cover 630x500 and 1280x720, banner 1920x540,
                 page background 1920x1080, embed background 1080x1920
    screenshots/ 5 phone screenshots
    video/       36-second gameplay video (MP4, no sound)
    symbols/     The 9 game symbols as SVG artwork
  docs/                 README.txt, store-listing.txt, level-table.csv, CREDITS.txt

HOW TO PLAY LOCALLY
  1. Unzip this file.
  2. Open the lock-breaker folder and double-click index.html.
  Keep index.html and runner.js together. Works in Chrome, Edge, Firefox and
  Safari. No internet and no installs needed.

UPLOADING TO A GAME SITE
  Most game sites (itch.io, CrazyGames, Poki) need index.html at the TOP LEVEL
  of the zip, not inside a folder. For that, zip the CONTENTS of this folder
  (index.html, runner.js, manifest.webmanifest, icons) without the folder
  itself, or use the separate lock-breaker-game-upload.zip.
  Do not rename the files. Embed size: 480 x 800 (phone portrait).

CONTROLS
  Phone: tap symbols, then "Lock in guess".
  Desktop: keys 1-9 place a symbol, Backspace removes, Enter locks in or
  continues, Esc returns to the map.

SAVING
  Levels and stars save in the browser on each device. "Save or restore
  progress" on the map shows a save code to move progress to another device.
  START_LEVEL near the top of runner.js sets the first level for new players.

TECH NOTES
  Engine: none. Custom HTML5 (vanilla JavaScript), CSS, Web Audio sound effects
  and the browser speech voice. Sounds are generated in code, so there are no
  audio files. No external requests.
