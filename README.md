# Sarrow

Personal game backlog manager. Keep track of pending, playing and
abandoned games, with notes on where you left off and a roulette
to decide what to play next.

## Features
- Game library with cards, status and progress
- Search powered by RAWG
- Filterable roulette
- Steam library import (planned)

## Project structure
- `frontend/` – static web app (HTML, CSS, vanilla JS)
- `backend/` – Node/Express server (Steam integration)

## Use it online
Open https://senkut.github.io/Sarrow/ (library, search and roulette
work directly in your browser; data is stored locally in your browser).

## Run it locally (development)
1. Clone the repo
2. Frontend: open `frontend/` with Live Server
3. Backend (needed only for Steam import): `cd backend`,
   copy `.env.example` to `.env`, add your keys, then
   `npm install` and `npm start`

## Credits
Game data by [RAWG](https://rawg.io)

Some functions also by How Long to Beat [How long to Beat](https://howlongtobeat.com/)
