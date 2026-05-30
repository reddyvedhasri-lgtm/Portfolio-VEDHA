# Vedha Sri Reddy — Personal Portfolio

A **premium, fully-interactive personal portfolio website** built with pure HTML, CSS, and JavaScript. Designed with the aesthetics of Apple, Linear, Stripe, Notion, and Framer Showcase — featuring a soft white palette, glassmorphism, lavender gradients, and smooth animations throughout.

---

## 🌐 Live Preview

Open `index.html` locally or deploy to [Vercel](https://vercel.com) for a live URL.

```bash
# Local preview
npm run dev
# → http://localhost:3000
```

---

## 📁 Project Structure

```
Portfolio-VEDHA/
├── index.html              ← Main portfolio landing (Home, Projects, Achievements)
├── style.css               ← Global design system (tokens, glassmorphism, animations)
├── script.js               ← SPA router, scroll reveals, card tilts, stats counter
├── vercel.json             ← Vercel routing config for project subpaths
├── package.json            ← npm scripts
│
└── projects/
    ├── sudoku/             ← ✅ Fully playable Sudoku (backtracking, 3 difficulties, win detection)
    ├── snake/              ← ✅ Snake Arena (rAF game loop, localStorage high score, D-pad)
    ├── sales-dashboard/    ← ✅ Sales Dashboard (Chart.js, 4 charts, region/category filters)
    ├── data-analytics/     ← ✅ Analytics Studio (CSV upload, PapaParse, scatter + trend charts)
    ├── tictactoe/          ← ✅ Tic Tac Toe (Minimax AI, 2-player mode, persistent score)
    └── resume-validator/   ← ✅ Resume Validator (keyword density, section analysis, score meter)
```

---

## 🎨 Design Language

| Property | Value |
|---|---|
| Background | `#fafafd` (soft white) |
| Accent 1 | `#8b5cf6` (lavender) |
| Accent 2 | `#0ea5e9` (sky blue) |
| Accent 3 | `#f97316` (soft peach) |
| Typography | Outfit (headings) + Inter (body) |
| Cards | Glassmorphism — `backdrop-filter: blur(20px)` |

---

## 🚀 Deploying to Vercel

1. Push this folder to a GitHub repository
2. Connect it to [vercel.com](https://vercel.com)
3. Set **Framework Preset** to `Other`
4. Set **Root Directory** to `./`
5. Deploy — all 6 project routes are pre-configured in `vercel.json`

---

## 📄 Portfolio Sections

| Section | Description |
|---|---|
| **Hero** | Name, animated role ticker, CTA buttons |
| **About** | Bio with glassmorphism feature cards |
| **Experience** | Internship timeline (Cybersecurity & AI) |
| **Skills** | Animated progress bars (Programming, Data, Cyber, AI) |
| **Learning Journey** | 8-milestone roadmap grid |
| **Vision** | Dream career goals + future intentions |
| **Stats** | Count-up animation (6 projects, 5 certs, 400+ hours) |
| **Contact** | Email, GitHub, LinkedIn quick-links |
| **Projects** | 6 fully-functional interactive applications |
| **Achievements** | 2 hackathons + 5 technical certifications |

---

*Built by Vedha Sri Reddy · 2026*
