# Feet First

A prototype mobile game: a cat is falling, and you rotate your phone to turn it so it lands on its feet.

**Play:** https://benfoley.github.io/feet-first/ (open on a phone)

## Controls

- **Tilt**: tilt the phone left or right. The cat turns about four times as far as the phone.
- **Steer**: how far you tilt sets how fast the cat spins. Hold the phone level to stop.
- **Touch**: hold the on-screen arrow buttons to spin.
- **Spread**: hold anywhere (or the Spread button) to slow the fall. The cat also turns more slowly while spread.
- Keyboard for desktop testing: left/right arrows to spin, space to spread, Enter to drop.

Each drop treats however you're holding the phone as level. iPhones ask for motion permission the first time you tap "Drop the cat". Tilt needs the page served over HTTPS, which GitHub Pages provides.

## Scoring

| Landing | Angle off feet-down | Result |
| --- | --- | --- |
| Purrfect | up to 10° | 100 points |
| Nice | up to 25° | 60 points |
| Wobbly | up to 45° | 25 points |
| Splat | more than 45° | lose one of 9 lives |

Points scale with level, and consecutive landings add a streak bonus. Birds start knocking the cat into new spins from level 2, and wind gusts start at level 3.

## Tech

One self-contained `index.html`: canvas rendering and the DeviceOrientation API, with no build step.
