# Developer tools to take out before the public demo

Every switch, shortcut and test button that is only there for Roy's testing. Each one is marked in index.html with a comment.

All of them follow Developer mode (the `DEV` const, from the `gvh-dev` setting), switched in Settings with the button that replaced Reset game. Off plays as a new player and wipes all progress; on brings the tools back with 10,000 coins. For release: set DEV to false (or take the tools out) and take the Developer mode button out of Settings.

1. RAY_TEST (const, true): the ray gun counts as unlocked without collecting 10, and every ray gun upgrade needs only coins.
2. Ray gun on/off switch (Upgrades screen, Ray gun card, "Switch on / Switch off"; saved as the `ray` setting): off plays as if the gun were still locked. Players get the gun on once they unlock it, so the button goes with RAY_TEST.
3. BOMB_TEST (const, true): the Tzar Bomba counts as unlocked without 15 badges and a maxed zimmer strike.
4. ENDLESS_TEST (const, true): Endless Hordes is open without beating the countryside twice.
5. BADGE_TAP_TEST (const, true): tapping a badge on Collectibles earns or un-earns it.
6. Test purse: 10,000 coins added once per phone (`gvh-test10k`).
7. Developer mode button in Settings (replaced the old wipe button, 28 Dec): two taps switch the tools off and wipe all progress, or back on with 10,000 coins.
8. Reset upgrades button on the Upgrades screen (gives back every coin spent on upgrades and weapons).
9. Skip to boss button (top bar, `#toboss`).
10. Slow-mo button (top bar, `#slow`).
11. Tap on Granny's picture fills her meter (for trying the zimmer strike and the bomb).
12. The red "Granny frame … missing" note (a safety net for a frame error that couldn't be reproduced): keep the fallback, drop the note.
13. SANDBOX (const, DEV): Endless wave 1 is a test wave. Roy 28 Dec: empty for now, he skips it (`sandboxList` returns nothing; the code for a sandbox with one of each kind of foe in turn, four rounds, two on the street at a time, is kept under it). Nobody loses health from the foes; every third blow knocks a foe down and his second knockdown sends him off for the next kind. "Skip test wave" (top middle, `#sbskip`) starts the real waves. Take out SANDBOX, `sandboxOn`, `sandboxList`, `sandboxSkip`/`sandboxSkipBtn`, the `#sbskip` style, the `test` checks in newWave, enlist, grannyHurt0 and hitGoon, and the "Test wave" label in the HUD. (Scrapyard Stan, who used to be the only foe here, is out of the game and archived outside the repo.)

Not a developer tool: the tutorial (`TUT`, `TUTOR`) runs only with Developer mode off, and stays in the release.

Also before release, not developer tools: fill in COFFEE_URL. (Roy 26 Dec: the Pleasureland sign and the coin stay as they are.)
