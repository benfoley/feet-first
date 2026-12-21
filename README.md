# Feet First

A prototype mobile game: a cat is falling, and you rotate your phone to turn it so it lands on its feet.

**Play:** https://benfoley.github.io/feet-first/ (open on a phone)

The original prototype is kept on the `backup/v0.1-prototype` branch.

## Controls

- **Tilt**: tilt the phone left or right. The cat turns about four times as far as the phone.
- **Steer**: how far you tilt sets how fast the cat spins. Hold the phone level to stop. This is the best mode for trick spins.
- **Touch**: hold the arrow buttons to spin, with Spread and Snap buttons.
- **Spread**: hold anywhere to slow the fall and glide in the direction the cat is leaning. The cat turns more slowly while spread.
- **Snap**: quick-tap to swing the back half straight. The back half follows the front with a lag, the way real cats twist.
- Keyboard for desktop testing: left/right arrows to spin, space to spread, down arrow or S to snap, Enter to drop.

## Scoring

| Landing | Angle off feet-down | Points |
| --- | --- | --- |
| Purrfect | up to 10° | 100 |
| Nice | up to 25° | 60 |
| Wobbly | up to 45° | 25 |
| Splat | over 45° | lose one of 9 lives |

The angle is the average of the front and back halves. Points scale with level. Bonuses are added on top:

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

Every 250 points you score, across all runs, unlocks the next reward:

| Points | Unlock |
| --- | --- |
| 250 | Tuxedo coat |
| 500 | Backyard scene |
| 750 | Chonk cat (turns slowly, falls fast, bounces off rough landings) |
| 1000 | Calico coat |
| 1250 | Beach scene |
| 1500 | Kitten (quick and twitchy, overshoots in Tilt mode) |
| 1750 | Midnight coat |
| 2000 | Snow night scene |
| 2250 | Long cat (the back half lags far behind; snap it straight) |
| 2500 | Siamese coat |
| 2750 | Space station scene (low gravity) |
| 3000 | Golden coat |

After 3000, each further 250 points earns a bonus star. Progress and choices are saved in the browser.

## Tech

One self-contained `index.html`: canvas rendering, the DeviceOrientation API and Web Audio, with no build step and no asset files.
