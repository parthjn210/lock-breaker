# Lock Breaker website

## Folders
    index.html        Home: Play, How to play, Walkthrough, About, Contact
    privacy.html      Privacy Policy
    404.html          Not-found page (assumes the repo is named lock-breaker)
    .nojekyll         Tells GitHub Pages to serve files as they are
    css/site.css      Website styles
    js/site.js        Play buttons
    assets/logo.svg   Logo and favicon
    game/index.html   Your game page
    game/game.js      Your game logic
    game/gm-sdk.js    GameMonetize SDK setup (off until you add the ID)

## Deploy on GitHub Pages (free, public repository)
1. Sign in at github.com and create a public repository named `lock-breaker`.
2. Unzip this project. Choose **Add file > Upload files** and drag in the *contents* of the folder, keeping the subfolders. `index.html` must be at the top level.
3. If `.nojekyll` is hidden on your computer, use **Add file > Create new file**, name it `.nojekyll`, and commit.
4. Open **Settings > Pages**. Under Source pick **Deploy from a branch**, then `main` and `/ (root)`. Save.
5. After a few minutes visit `https://USERNAME.github.io/lock-breaker/`.

Before or after deploying: add your contact email in `index.html`, and the canonical links marked in the page heads.

## Add a walkthrough video
In `index.html`, replace the `<div class="empty">` block with:

    <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Level walkthrough"
      style="width:100%;aspect-ratio:16/9;border:0" allowfullscreen></iframe>

Then mention YouTube in the Privacy Policy.

## GameMonetize SDK
- Your ZIP contained no SDK. It is now referenced once, in `game/gm-sdk.js`, loaded only by the game page.
- To turn it on, replace the first `"YOUR_CONFIRMED_GAME_ID"` (the `var GAME_ID` line only) with the ID from your dashboard.
- `SDK_GAME_PAUSE` suspends audio, stops the voice and blocks input. `SDK_GAME_START` restores them. Your saved sound setting is unchanged. A map animation already running finishes silently.
- `SDK_READY` and `SDK_REWARDED_GRANTED` do nothing: the game has no reward feature.
- **No ad request is made.** Add one only from GameMonetize's official instructions. Ads are untested.

## Publisher ads
Two hidden slots are marked `AD SLOT` in `index.html`. Keep them hidden until you are approved and have official code. Keep publisher code out of `game/`. Never click your own ads or generate traffic artificially. Some ad programs require an `ads.txt` at the domain root, which a `/lock-breaker/` project site does not control.

## Testing checklist
- [ ] Home page loads with styles and logo at the `/lock-breaker/` URL
- [ ] Play Now works on desktop (in page) and phone (full screen)
- [ ] Level 1 can be won; stars appear and level 2 unlocks
- [ ] Losing offers a new code
- [ ] Reload keeps progress
- [ ] Save code copies and restores
- [ ] Sound, voice and mute work
- [ ] Phone, tablet and desktop layouts; landscape phone shows the rotate notice in full screen
- [ ] In the console on the game page, `LockBreaker.pause()` silences and blocks; `LockBreaker.resume()` restores
- [ ] After adding the ID: one `sdk.js` request in the Network tab, and no console errors
- [ ] After adding the ad request: a real ad pauses and resumes the game (test without an ad blocker)

Progress saved at your old game address does not carry over automatically. Copy the save code there and restore it here.
