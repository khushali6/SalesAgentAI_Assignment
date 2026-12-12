# Aangan Capital: Loan Against Property voice agent

A system prompt and supporting code for an outbound qualification call for Aangan Capital's Loan Against Property (LAP) product. The agent runs on the [Bolna](https://bolna.ai) voice platform and speaks Hindi or English. It asks seven eligibility questions in order and handles disqualification, loan transfer, callback and expert handoff.

Live demo page: https://sales-agent-ai-assignment.vercel.app

## What is in this repository

| Path | What it is |
|---|---|
| `system_prompt.md` | The agent's system prompt (v3), as deployed on both agents |
| `bolna/` | Python scripts that create/update the Bolna agents, place calls and export recordings and transcripts |
| `api/` | Vercel serverless functions behind the demo page: `POST /api/call`, `GET /api/calls` |
| `public/` | The static demo page |
| `calls/` | Recordings (`.mp3`) and transcripts (`.md`) of the two live calls, Hindi and English |
| `simulations/` | Transcripts of the simulated text-call test runs |
| `testing_notes.md` | What was tested, what failed and what changed in the prompt |
| `test_matrix.md` | The planned test scenarios |
| `submission.md` | The submission note |
| `videos/` | Demo videos, in Hindi and English, with the real call audio |
| `video_build/` | The scripts that produced the videos (Playwright, ffmpeg) |

## Setup

Requires Python 3.10+ and Node 18+.

```bash
cp .env.example .env        # then put your Bolna API key in .env
```

Create or update the two agents (Hindi and English) from `system_prompt.md`:

```bash
python3 bolna/create_agents.py
```

Place a call. On a Bolna trial account, only verified numbers can be called:

```bash
python3 bolna/make_call.py --lang hi --name "Your Name" --to +91XXXXXXXXXX
```

Export recordings and transcripts to `calls/`:

```bash
python3 bolna/export_calls.py
```

Run the demo page and API locally on http://127.0.0.1:8765:

```bash
python3 bolna/server.py
```

## Deploy to Vercel

```bash
npx vercel login
npx vercel env add BOLNA_API_KEY      # paste the key for production
npx vercel --prod
```

`vercel.json` serves `public/` and runs `api/*.js` as Node functions. `.vercelignore` keeps the Python scripts, calls and videos out of the deployment, so Vercel does not try to build them.

## Rebuilding the videos

```bash
cd video_build
npm install
export PLAYWRIGHT_BROWSERS_PATH=$HOME/Library/Caches/ms-playwright
node make.mjs hi      # or: node make.mjs en
```

Narration uses macOS text-to-speech (`say`). The call audio is from the real recordings.

## Known limits

- Two live calls exist: the Hindi call finished the checklist, and the English call ended when the caller hung up at the income question.
- Disqualification, loan transfer and callback paths were tested only in simulated text calls, not on a live phone line. See `testing_notes.md` for details.
- The Bolna trial account can only call verified numbers.
- Never commit `.env`. The Bolna API key has to stay out of the repository.
