# Portfolio City

My portfolio as a small 3D city. Walk around, open the doors and read about the work behind them.

![The start screen: a character with a hair bun and leopard glasses in front of the industries house](docs/start.jpg)

I am Aliaksei Dzeuksh, a Senior Frontend Engineer from Warsaw. A CV lists what I did. Here you can play with it: move an old tower to Next.js floor by floor, connect the pipes between a database and a page, or break one market stall and watch the others keep working.

In a hurry? The **One-minute tour** takes you to six places with the main numbers and a short text at each. The **Classic CV version** link in the corner opens my CV as a normal page, with a PDF to download.

## What is in the city

| District | Places |
|---|---|
| **Start here** | My Career, Contact Me, and a house covered in billboards: the 11 industries I have worked in |
| **Projects** | An industrial quarter with one building per company: Productive Edge with the Booking Platform tower, EffectiveSoft, Abiatec, and one for freelance work and my own projects |
| **Skills** | Tech Stack, Backend, Performance, Leadership |
| **Hobbies** | Gym, Tattoo Studio, Airport |

Most places have a small game or something to try, and some of them change the city: publish a text in myPension and the giant phone on the roof shows it.

A company building has a counter and a plate for each project on its front. The projects take turns on the roof, and the one you pick inside stays there.

| | |
|---|---|
| ![The house with eleven billboards, one per industry](docs/street.jpg) | ![A stop of the one-minute tour at Productive Edge](docs/card.jpg) |

![The large map with four named districts](docs/map.jpg)

## Controls

| Action | Keyboard | Phone |
|---|---|---|
| Walk | WASD, arrow keys, or click the ground | Joystick, or tap the ground |
| Open a door | E | Button on the screen |
| Get on or off a skateboard or scooter | F | Button on the screen |
| Large map | M | Tap the small map |
| Show or hide this list in the city | H | The question mark |

The T-shirt button in the corner switches between day and night, and the speaker turns the sound on and off.

## Run it

You need Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3210.

| Command | What it does |
|---|---|
| `pnpm build` | Writes a static site to `out/`, ready for any static host |
| `pnpm typecheck` | Checks the types |
| `pnpm test` | Runs the unit tests: map, collisions and game rules |

## How it is made

Next.js, React and TypeScript, with Three.js through React Three Fiber for the 3D and Zustand for state.

- **No 3D files.** The character, the buildings and the cars are built in code from simple shapes.
- **No audio files.** The music and every sound are generated in the browser with the Web Audio API.
- **No physics engine.** Walking, riding and collisions are a few small functions with tests.
- **Visit counts.** [GoatCounter](https://www.goatcounter.com), without cookies: pages, where visitors came from, and a few events such as a CV download.
- **The CV.** The PDF is `public/Aliaksei-Dzeuksh-CV.pdf`, exported from my CV document. The classic page holds the same text in `app/classic/page.tsx`.

## Find your way in the code

| Path | What it holds |
|---|---|
| `src/content/places.ts` | Texts of the city, links, skills and districts. Start here to change the copy |
| `src/content/travel.ts` | Countries on the airport map |
| `src/game/world.ts` | The map: buildings, roads, trees, doors, collisions |
| `src/game/Character.tsx`, `Player.tsx` | The character, movement and camera |
| `src/game/Buildings.tsx`, `Landmarks.tsx`, `WorkRoofs.tsx`, `IndustriesHouse.tsx`, `CompanyHouse.tsx`, `Tower.tsx`, `AiLine.tsx`, `Works.tsx`, `Greens.tsx` | How the buildings and their roofs look |
| `src/game/Rides.tsx`, `Traffic.tsx`, `Ball.tsx` | Boards and scooters, cars, people, ducks, the football |
| `src/game/sound.ts` | Music and effects |
| `src/game/snake.ts`, `puzzles.ts`, `lifts.ts` | Rules of the small games and the gym |
| `src/ui/` | Start screen, map, joystick, cards and games |
| `app/classic/` | The CV page |

Country outlines come from [Natural Earth](https://www.naturalearthdata.com), which is in the public domain.

## Contact

[LinkedIn](https://www.linkedin.com/in/alekseydevksh) · [GitHub](https://github.com/alekseydevksh)
