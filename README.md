# Feet First

A prototype mobile game: a cat is falling, and you rotate your phone to turn it so it lands on its feet.

**Play:** https://feetfirstgame.online (open on a phone). The old address, https://benfoley.github.io/feet-first/, redirects there.

The original prototype is kept on the `backup/v0.1-prototype` branch.

## Controls

- **Tilt**: tilt the phone left or right. The cat turns about four times as far as the phone.
- **Steer**: how far you tilt sets how fast the cat spins. Hold the phone level to stop. This is the best mode for trick spins.
- **Touch**: hold the arrow buttons to spin, with a Spread button.
- **Spread**: hold anywhere to slow the fall and glide in the direction the cat is leaning. The cat turns more slowly while spread.
- **Ability**: land 3 Purrfects in a row to earn a charge of your cat's ability (you can bank up to 3). Tap the gold button to use one, at most once per drop. It pulses red when you're about to Splat, so you can save it for a clutch.
- Keyboard for desktop testing: left/right arrows to spin, space to spread, up arrow or A for the ability, Enter to drop.

## Scoring

| Landing | Angle off feet-down | Points |
| --- | --- | --- |
| Purrfect | up to 10° | 100 |
| Nice | up to 25° | 60 |
| Wobbly | up to 45° | 25 |
| Splat | over 45° | lose one of 9 lives |

Points scale with level. Bonuses are added on top:

- **Trick**: +50 for each full 360° spin you turn yourself, if you still land on your feet.
- **Clutch save**: +40 if you were more than 45° off with about a metre to go and still landed within 25°.
- **Streak**: +10 × the streak for consecutive feet-first landings.

## Things on the ground

| Prop | Effect |
| --- | --- |
| Cushion | +50 for a soft landing; a Splat becomes "Cushioned!" with no life lost |
| Puddle | Half points |
| Dog | No points; landing badly costs a life |
| Bin | The cat ends up inside, tail out; no points, no life lost |
| Flowerpot | +30 for a garden-statue pose |

Birds bump the cat into a new spin from level 2. Wind gusts start at level 3.

## Feel

- Slow motion for the last couple of metres, then screen shake and a vibration on landing.
- Synthesised sounds: meows, a yowl when the cat is upside down near the ground, purr chirps, thuds, a splash, barks and a bin clang. They can be switched off in the menu.

## Daily drop

Everyone gets the same five drops each day, generated from the date. You can copy your result to share it.

## Cat Pass

Points you score in any mode build up toward the Cat Pass. Each tier costs 250 more points than the one before, so later unlocks take longer:

| Total points | Unlock |
| --- | --- |
| 500 | Tuxedo coat |
| 1,250 | Backyard scene |
| 2,250 | Chonk cat |
| 3,500 | Calico coat |
| 5,000 | Beach scene |
| 6,750 | Kitten |
| 8,750 | Midnight coat |
| 11,000 | Snow night scene |
| 13,500 | Long cat |
| 16,250 | Siamese coat |
| 19,250 | Space station scene (low gravity) |
| 22,500 | Golden coat |
| 26,000 | Ninja cat |

After 26,000, each further 3,500 points earns a bonus star. Progress and choices are saved in the browser, or in your account if you sign in.

## Cats and abilities

Abilities are earned from Purrfect streaks (3 in a row = 1 charge, up to 3 banked, reset each run). Every ability can rescue a bad drop.

| Cat | Handling | Ability |
| --- | --- | --- |
| Classic | Balanced | **Steady**: stops the tumble and turns the cat most of the way to feet-down |
| Chonk | Turns slowly, falls faster, turns 45–70° Splats into Wobbly | **Ground pound**: drops fast, ignores birds and wind, and bounces out of any Splat |
| Kitten | Quick, overshoots in Tilt mode | **Zoomies**: a 360° trick spin that ends feet-down |
| Long cat | Extra long, turns a bit slower | **Stretch**: floats slowly and glides sideways for 2.5 seconds |
| Ninja cat | Slightly quicker turns | **Focus**: 2.5 seconds of slow motion |

## Scenes

Unlocked scenes have longer falls, with more birds, and pay more points. The Daily drop always uses standard heights and points, so it stays fair.

| Scene | Fall height | Points |
| --- | --- | --- |
| City dusk | ×1 | ×1 |
| Backyard | ×1.2 | ×1.1 |
| Beach | ×1.35 | ×1.2 |
| Snow night | ×1.55 | ×1.35 |
| Space station | ×1.7, plus low gravity | ×1.5 | Progress and choices are saved in the browser.

## Accounts and ads

- Players start as guests; progress saves on the device. Tap the pill at the top of the menu to sign in with Google or email and sync progress to an account (Firebase). Accounts switch on once `config.js` has a Firebase config. See [RELEASE.md](RELEASE.md).
- Players can set a **player name** (3–16 letters, numbers, spaces, dots, dashes or underscores, with a basic rude-word filter) in the account panel. It saves on the device and, when signed in, in the account's save. Real names and emails are never stored in the database.
- Optional rewarded ads in Classic mode: +1 life when you run out, or +1 ability charge when you have none (each once per run). On the website these are short test ads; real ads come from AdMob in the phone app or the CrazyGames SDK on CrazyGames.
- [RELEASE.md](RELEASE.md) is the full guide to switching on accounts, earning from ads and releasing on the App Store and Google Play.

## Tech

`index.html` holds the game: canvas rendering, the DeviceOrientation API and Web Audio, with no build step and no asset files. `config.js` holds the account and ad settings, and `firestore.rules` holds the database security rules.
