# Developer tools to take out before the public demo

Every switch, shortcut and test button that is only there for Roy's testing. Each one is marked in index.html with a comment.

1. RAY_TEST (const, true): the ray gun counts as unlocked without collecting 10, and every ray gun upgrade needs only coins.
2. Ray gun on/off switch (Upgrades screen, Ray gun card, "Switch on / Switch off"; saved as the `ray` setting): off plays as if the gun were still locked. Players get the gun on once they unlock it, so the button goes with RAY_TEST.
3. BOMB_TEST (const, true): the Tzar Bomba counts as unlocked without 15 badges and a maxed zimmer strike.
4. ENDLESS_TEST (const, true): Endless Hordes is open without beating the countryside twice.
5. BADGE_TAP_TEST (const, true): tapping a badge on Collectibles earns or un-earns it.
6. Test purse: 10,000 coins added once per phone (`gvh-test10k`).
7. Wipe button in Settings (the note "For testing: two taps wipe all progress and upgrades and set coins to 10,000").
8. Reset upgrades button on the Upgrades screen (gives back every coin spent on upgrades and weapons).
9. Skip to boss button (top bar, `#toboss`).
10. Slow-mo button (top bar, `#slow`).
11. Tap on Granny's picture fills her meter (for trying the zimmer strike and the bomb).
12. The red "Granny frame … missing" note (a safety net for a frame error that couldn't be reproduced): keep the fallback, drop the note.
13. SANDBOX (const, true): Endless wave 1 is a test wave, a sandbox with one of each kind of foe in turn (four rounds, two on the street at a time). Nobody loses health from the foes; every third blow knocks a foe down and his second knockdown sends him off for the next kind. "Skip test wave" (top middle, `#sbskip`) starts the real waves. Take out SANDBOX, `sandboxOn`, `sandboxList`, `sandboxSkip`/`sandboxSkipBtn`, the `#sbskip` style, the `test` checks in newWave, enlist, grannyHurt0 and hitGoon, and the "Test wave" label in the HUD. (Scrapyard Stan, who used to be the only foe here, is out of the game and archived outside the repo.)

Also before release, not developer tools: fill in COFFEE_URL. (Roy 26 Dec: the Pleasureland sign and the coin stay as they are.)
