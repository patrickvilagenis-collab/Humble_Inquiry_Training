# Humble Inquiry Training — Schindler

A Schindler-branded training web app for **Humble Inquiry** (Edgar H. Schein): learn the method, browse the 63
questions from the Schindler Operational Safety & Quality leaflet, and practice real conversations with an
**AI field technician** powered by Claude.

## Pages

| Page | What it does |
| --- | --- |
| `/` | Landing page — the method in a nutshell, the 4Ds, the golden rule |
| `/learn` | The full training content: definition, vulnerability, communication channels (7/38/55), operational visibility pyramid (100/74/9/4), questioning principles, 6 practical tips, benefits |
| `/questions` | Searchable, filterable bank of the 63 leaflet questions, grouped by theme |
| `/simulator` | The Humble Inquiry game: draws scenario cards (danger zone + hazards + individual & technical error traps) and lets you role-play the supervisor against an AI technician who holds the hidden ground truth. Includes an AI coach that scores your humble inquiry performance |

## The AI agent

The simulator uses two agent modes behind one API route (`app/api/chat/route.js`):

- **Technician** — plays a guarded field technician who only opens up when you practice genuine humble inquiry
  (open questions, neutral language, curiosity). Answers in whatever language you write.
- **Coach** — evaluates your transcript: ask/tell ratio, open-ended questions, blame-free language, 4Ds usage,
  and how much of the hidden scenario you uncovered.

## Getting started

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000.

## Deploying to Vercel

1. Import the repository in Vercel.
2. Add the environment variable `ANTHROPIC_API_KEY` (Project → Settings → Environment Variables).
3. Deploy. Everything except the simulator works without the key; the simulator will show a friendly
   configuration message until the key is set.

Optional: set `ANTHROPIC_MODEL` to override the default model (`claude-sonnet-5`).

---

Schindler Operational Safety & Quality · Ref. J 46202050_00 · *We Elevate*

4Ds (Dumb, Dangerous, Difficult, Different) is a registered trademark of Learning Teams Inc.
