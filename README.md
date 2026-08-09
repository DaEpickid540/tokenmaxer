# 🔥 TokenMaxer

**Cookie Clicker, but everything's on fire.**

An idle/incremental clicker game where you burn tokens instead of baking cookies. Buy real-world AI "burners," call in bigger models for temporary multipliers, survive disasters and sabotage events, rebirth for permanent buffs, and climb the leaderboard.

**Play it live:** [https://tokenmaxer.web.app/](https://tokenmaxer.web.app/)

## Features

- **Click-to-burn core loop** with an ever-growing shop of satirical AI "burners" across 8 unlockable categories (Home Usage → Post-Singularity)
- **Model Boosts** — mock-call bigger models (Gemini, GPT, Claude, etc.) for temporary burn multipliers
- **Levels, achievements, and a skill tree**
- **Rebirth system** for permanent buffs after resetting progress
- **Random events** — disasters, outages, and "HateGPT" sabotage mini-games
- **Cloud leaderboard** (Firebase Auth + Firestore, anonymous sign-in)
- **Mini player** — pop the burn button out into a small always-on-top floating window (Chrome/Edge Document Picture-in-Picture) so you can keep clicking while you work
- Save/export/import, all stored locally in `localStorage`

## Tech stack

- Vanilla HTML/CSS/JS, no build step
- Firebase Hosting + Auth + Firestore (`firebase-cloud.js`)

## Running locally

Just open `index.html` in a browser — no server or build required. Cloud leaderboard features need network access to Firebase.

## Deploying

```bash
firebase deploy --only hosting:tokenmaxer
