# cvsnap — Resume Builder

A resume-builder web app built with React 18 and Vite. The UI is organised
under `src/components/` (auth, common, dashboard, landing, layout and resume
components), with shared state in `src/contexts/` and configuration in
`src/config/`.

## Tech stack

- React 18 + Vite 6
- Tailwind CSS 3
- react-router-dom for routing
- react-hook-form for resume form handling
- react-to-print, html2canvas and jsPDF for print/PDF export
- Firebase (auth/data) and Framer Motion for animation

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start the dev server     |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run ESLint               |

## Environment variables

Local secrets belong in a `.env` file, which is git-ignored (see
`.gitignore`). Do not commit real credentials.
