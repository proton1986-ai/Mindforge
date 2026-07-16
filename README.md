# MindForge — Executive Thinking Quiz Lab

A single-page, installable PWA that generates AI quizzes (online, web-search-backed, or offline from your own notes/PDFs), with an optional Executive Thinking Mode that trains Observe → Recall → Plan → Decide before every answer, plus performance history with a score chart.

## Important: this app needs a working connection to Claude to generate questions

There are two ways to run it. **Pick one before sharing the link with anyone.**

---

### Option A (recommended for sharing publicly): Netlify + a server-side proxy

This keeps your Anthropic API key private on the server — visitors never see it.

1. Push this whole folder to a GitHub repo.
2. Go to [netlify.com](https://netlify.com) → "Add new site" → "Import an existing project" → connect the GitHub repo.
   Netlify will detect `netlify.toml` automatically (build settings can stay default — no build command needed, publish directory is `.`).
3. In the Netlify dashboard for your new site: **Site configuration → Environment variables** → add
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
4. Trigger a deploy (Netlify usually does this automatically after step 3).
5. Your live app is now at `https://your-site-name.netlify.app` — share **that** link, not a raw GitHub Pages link.

The app auto-detects the proxy at `/.netlify/functions/claude-proxy` and uses it silently. No visitor ever needs to enter a key.

---

### Option B (quick/simple, static-only): GitHub Pages, everyone brings their own key

If you just want the raw files on GitHub Pages with no backend:

1. Push this folder to a GitHub repo, enable **GitHub Pages** (Settings → Pages → deploy from branch).
2. Share the `https://yourusername.github.io/reponame/` link.
3. Each visitor taps the ⚙️ Settings icon inside the app and pastes their **own** Anthropic API key (from console.anthropic.com). It's stored only in their browser.

⚠️ This means every person who wants to use the app needs their own Anthropic API key — not realistic for casual users like students. It also means if *you* enter your own key in your browser, that key lives in your browser's storage and is used for direct API calls with a header that permits browser use — fine for your own personal device, but **do not** put your own key in and then hand your unlocked phone to someone else, and don't reuse a key with a high spending limit for this.

**Option A is strongly recommended if you're actually sharing this with students or family.**

---

## Files

- `index.html` — the entire app (UI, quiz logic, AI prompts, chart, storage)
- `manifest.json` — PWA metadata (name, icons, colors) so it's installable
- `sw.js` — service worker; caches the app shell for fast/offline loading (never caches API calls)
- `netlify/functions/claude-proxy.js` — the secure server-side proxy (Option A)
- `netlify.toml` — tells Netlify where the function lives
- `icons/` — app icons for the home screen

## Installing on a phone

New visitors will see an "Install MindForge" banner (Android/Chrome: one-tap install; iOS/Safari: banner explains to use Share → Add to Home Screen). Once installed it opens full-screen, like a native app.

## Data & privacy notes

- Quiz performance history is stored in `localStorage` — on-device only, per browser, not shared between devices or sent anywhere.
- In Option A, your Anthropic key never leaves your Netlify server.
- In Option B, whatever key a visitor enters is stored only in their own browser.
