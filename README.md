# Berth

The Berth site: home (`/`), the Fix product page (`/fix`) and the film (`/film`).
Next.js 15, App Router, no UI framework; all styling is in `app/globals.css`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Vercel deploys every push to `main`.

## Where things are

- `components/Hero.tsx`, `Lifecycle.tsx`, `Desk.tsx`, `Faq.tsx`: home page sections, with their copy
- `components/Ledger.tsx`: the sample voyage on `/fix`
- `components/Trails.tsx`: the moving sea lanes above the footer
- `components/film.ts`: film file, length and stills; change these when the film changes
- `components/links.ts`: email address and call link
- `public/assets/`: the ship image, the film, its share image and its opening still
