# Promise Night — Saida 1

Study and quiz site for Promise Night (ليلة الوعد), Lebanese Scout Association, Saida 1 group.

Static site: open `index.html`. Deploy on Vercel with no build step.

## Scores for the leader

Scouts' quiz results are saved by `api/scores.js` into an Upstash Redis database.
Typing the name **ch.wassim**, **ch.raed**, **ch.lana**, **ch.salma** or **ch.joelle** on the site shows everyone's results.

One-time setup on Vercel: project → **Storage** → **Create Database** → **Upstash for Redis** (free plan) → connect it to this project → **Redeploy**.
