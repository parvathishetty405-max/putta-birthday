# A little world for Putta

A romantic birthday keepsake built with React, Vite, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`. The generated site is in `dist/`
and can be deployed to Vercel as a Vite project.

## Personalize it

- **Photos:** The first two polaroids use `memory-01.jpeg` and
  `WhatsApp Image 2026-12-01 at 11.52.28 PM.jpeg` from
  `public/images/memories/`. These are the only two cards in the gallery.
  Update photo paths in `src/App.jsx` and captions in `src/content.js`.
- **Music:** A floating player embeds the YouTube video for "Yeh Fitoor Mera
  ❤️". Visitors can play or pause it and expand the responsive video; it never
  autoplays. Change the video ID and displayed title in `src/App.jsx`.
- **Your words:** Update the reasons, letter paragraphs, gift message, and
  hidden message in `src/content.js`. The bracketed letter paragraph is an
  editable prompt, not a personal memory.
- **Birthday details:** The name and displayed date are at the top of
  `src/content.js`. The live countdown currently targets December 2, 2026 in
  `getTimeLeft` in `src/App.jsx`.
