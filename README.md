# Anime Verse

A 1v1 anime crossover battle game for the browser. Two players join a private room, each gets a random fighter from *My Hero Academia*, *Jujutsu Kaisen* or *Demon Slayer*, and the stronger score takes the round.

![Two fighters face off, with their stats shown side by side](docs/images/battle.png)

> **Status:** online matches are paused while the database is offline. You can still run the game locally, or connect your own database using the steps below.

## How a match works

1. One player creates a room and shares the six-character code or the invite link.
2. Both players mark themselves ready, and the match starts.
3. Every round, each player is dealt a different fighter. You won't get the same one again for five rounds.
4. The fighters clash, and the higher score wins the round.

Play a **Best of 10**, or go **Endless** until someone leaves.

| Lobby | Round result |
|---|---|
| ![Lobby with a room code and two ready players](docs/images/lobby.png) | ![Round result showing both scores](docs/images/round.png) |

## How a round is scored

Each of the 243 fighters has five stats from 1 to 100:

| Attack | Defense | Speed | Intelligence | Special ability |
|---|---|---|---|---|
| 30% | 20% | 20% | 15% | 15% |

The weighted total is the fighter's power. Each round then adds or takes away up to 5 points, so an underdog can win a close match-up but not a hopeless one.

## Decisions worth a look

- **The database runs the match.** In online play, PostgreSQL functions deal the fighters, score the rounds and keep the tally. The browser only asks for the next step and shows the result.
- **Luck can be replayed.** The bonus comes from a seed saved with the round, so the same seed always gives the same result.
- **Dropped connections recover.** The lobby listens for live updates and also checks every 1.2 seconds. After a disconnect, the match reloads from the database.

## Run it locally

You need Node.js 20.

```bash
git clone https://github.com/viraj3106/Animeverse.git
cd Animeverse
npm install
npm run dev
```

Open <http://localhost:3000/Animeverse/>. Without a database the app runs in local mode, which is good for looking around. Playing against someone else needs the next step.

### Connect a database

1. Create a [Supabase](https://supabase.com) project and turn on anonymous sign-ins.
2. In the SQL editor, run the three files in [`supabase/migrations`](supabase/migrations) in order.
3. Copy `.env.example` to `.env`, then add your project URL and anon key.
4. Restart `npm run dev`.

## Tests

```bash
npm test
```

The tests cover scoring, fighter selection, the full roster and a complete match.

## Built with

React, TypeScript, Vite, Tailwind CSS and Supabase (PostgreSQL, Realtime and Auth).

More detail: [game rules](docs/GAME_RULES.md) · [architecture](docs/SYSTEM_ARCHITECTURE.md) · [database schema](docs/DATABASE_SCHEMA.md)

---

Designed and built by [Viraj R](https://github.com/viraj3106). This is an unofficial fan project. The characters and series belong to their respective owners.
