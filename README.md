# SoccerStar-Lite (100% Free Starter)

A tiny, free-to-host starter for a SoccerStar-like browser game.

**What you get**
- `web/` — static site (no build) with Tailwind CDN and a tiny JS app.
- `api/` — Node.js Fastify server with CORS and a couple of mock endpoints + Socket.IO (echo).
- Works on free tiers: GitHub (code), Render (API), GitHub Pages (web) or Render Static Sites.

---

## 0) Prereqs (all free)
- GitHub account
- Render account (free tier)
- (Optional) Supabase account — we will wire DB later; for now it's mock/in-memory.

## 1) Put this project on GitHub
1. Create a new repo on GitHub (private or public).
2. Upload all files from this zip (keep the folder structure).

## 2) Deploy the API (Render free)
1. On Render, **New > Web Service**.
2. Connect your GitHub repo and select the `api` folder as root.
3. Settings:
   - Environment: **Node**
   - Build command: `npm install`
   - Start command: `node server.js`
   - Free instance
4. After deploy, note the API URL (e.g. `https://your-api.onrender.com`).

## 3) Deploy the Web (free)
Two options:

**A) Render Static Site**
- New > Static Site
- Publish folder: `web`
- After deploy, set `API_BASE` in `web/app.js` to your API URL.

**B) GitHub Pages**
- Push to GitHub main branch
- In repo settings > Pages, select `main` branch `/root` or `/web` folder.
- Take the URL Pages gives you and test.

## 4) Try it!
- Open the web URL.
- Try "Login" (mock) and "Train" — you'll see a simple timing mini-game and a call to the API.

## 5) Next steps
- Replace the mock auth with real Auth (Supabase) and connect a Postgres DB.
- Add clubs and a simple leaderboard (we'll evolve in phases).

---

## Local run
- API: `cd api && npm install && node server.js`
- Web: Open `web/index.html` in a browser (or use a static server).

## Notes
- This is an intentionally small scaffold to reduce friction. We can migrate to React/Phaser later.
- Socket.IO is wired for a future match room; currently it echoes messages.
