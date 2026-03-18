Lumière Aesthetics — React conversion

This folder contains a minimal Vite + React scaffold that wraps the original `aesthetic-clinic.html` markup.

What I created
- `package.json` — scripts for dev/build/preview
- `index.html` — Vite entry (loads `src/main.jsx`)
- `src/main.jsx` — React entry
- `src/App.jsx` — injects the original markup into the DOM and wires basic interactivity (intersection observer, nav shadow, hamburger, booking alert)
- `src/index.css` — full stylesheet copied from the original page

How to run (Windows PowerShell)

1. Open PowerShell in the `react-app` folder:

```powershell
cd "d:\Download\2026\Aesth\react-app"
```

2. Install dependencies and run the dev server:

```powershell
npm install
npm run dev
```

Notes & next steps
- I kept the original visuals and CSS intact and injected the original HTML into the React app to reduce the risk of breaking SVG attributes or inline styles.
- This is a quick, safe conversion to a React + Vite app. If you'd like, I can now:
  - Convert major sections to proper React components (Nav, Hero, Services, About, Gallery, Footer).
  - Replace innerHTML usage with real JSX (this will require converting some SVG attributes to camelCase and moving inline styles to CSS classes).
  - Add simple form submission handling (send to an API) and validation.

Tell me which next step you want and I'll continue.
