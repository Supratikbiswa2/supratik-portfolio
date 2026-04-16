# Supratik Biswas — Portfolio

A clean, minimal developer portfolio built with React + Vite.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
```
Follow the prompts. Vercel auto-detects Vite and deploys in ~30 seconds.

### Option B — Vercel Dashboard (no CLI needed)
1. Push this folder to a GitHub repository.
2. Go to https://vercel.com → **Add New Project**.
3. Import your GitHub repo.
4. Vercel auto-detects Vite settings — just click **Deploy**.
5. Your site will be live at `https://your-project.vercel.app`.

## Project Structure
```
supratik-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── src/
    ├── main.jsx
    ├── App.jsx       ← all content lives here
    └── App.css       ← all styles
```

## Customization
- Edit **`src/App.jsx`** to update content (projects, skills, etc.)
- Edit **`src/App.css`** to tweak colors, fonts, or spacing
- Change the color palette via CSS variables at the top of `App.css`
