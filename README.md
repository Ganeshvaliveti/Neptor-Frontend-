# Neptor website

A responsive React + Vite landing page for Neptor, with an interactive 3D hero scene, WhatsApp-style website update simulator, responsive navigation, theme toggle, FAQ accordion and scroll reveals.

## Run locally

1. Install Node.js 18+.
2. Open this folder in Terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Main files

- `src/App.jsx` — page sections and interactions
- `src/Scene.jsx` — Three.js / React Three Fiber hero sculpture
- `src/styles.css` — responsive visual system
- `public/neptor-mark.webp` — supplied Neptor logo

## Notes

- The contact CTA currently opens `mailto:hello@neptor.me`.
- The simulator is a front-end demonstration; it does not connect to a live WhatsApp account or backend.
- The 3D sculpture is generated from Three.js geometry, so no external model download is required.
