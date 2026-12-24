# Ceylon Heritage Studio

Ceylon Heritage Studio is an interactive guide to Sri Lanka’s living heritage. It includes a cultural archive, hands-on labs, simulations, a heritage passport, and tools for designing paper lanterns and weaving patterns.

## Run locally

Use Node.js 20.9 or newer.

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Check or build the project

```powershell
npm run typecheck
npm run build
npm run start
```

The optional `npm run build:hosting` command generates a static export in `out/`.

## Project layout

- `app/` contains pages, route metadata, and global styles.
- `components/` contains interactive tools and shared page sections.
- `data/` contains archive entries, simulation descriptions, and translations.
- `lib/` contains shared simulation logic and browser utilities.
- `public/` contains the site’s images and media.
