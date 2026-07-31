# Lab Station — Next.js Frontend

A complete frontend-only showcase website inspired by Lab Station's industrial yellow/black visual identity.

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Next/Image
- No backend and no database

## Included routes

- `/` — Homepage built from independent section components
- `/menu` — Filterable menu and original visual menu boards
- `/reservations` — Frontend reservation demo
- `/story` — Brand/concept page
- `/gallery` — Responsive photo gallery

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Notes

- All supplied photos are stored in `public/images`.
- The reservation form currently simulates success in the browser only.
- Opening hours and menu text are easy to edit in the page files and `data/menu.ts`.
