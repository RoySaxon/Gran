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

Also before release, not developer tools: change the "Pleasureland" arcade sign and the emblem on the caped stag lad, and fill in COFFEE_URL.
