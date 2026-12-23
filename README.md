# Kowsalya R – Portfolio (React + Vite)

Built from the corrected Figma design (node 302:1006).

Built from the corrected Figma design (node 302:1006).

```bash
npm install
npm run assets   # downloads the NEW/changed images from Figma into public/assets (existing files are skipped)
npm run dev
```

- Copy / nav / projects / skills / links: `src/data/content.js`
- Asset list: `src/data/assets.js` (Figma asset links expire ~7 days after they were generated)
- Contact form sends through EmailJS (keys in `src/components/Contact.jsx`)

## Scroll animation
Service and Project cards use the Animate.css `backInUp` entrance (package `animate.css`).
To use a different effect: change `animation="backInUp"` in `Services.jsx` / `Projects.jsx` and import its file from
`animate.css/source/<group>/<name>.css` in `src/main.jsx`. Remove `replay` to play it only the first time.
