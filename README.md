# Arras Industries - sito web

## Avvio rapido
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

`npm run build` esegue il type check, la build Vite e `scripts/prerender-meta.mjs`, che scrive in `dist/`
i meta tag e il JSON-LD di ogni pagina, la sitemap e alcuni controlli finali.

## Struttura
- `src/router.tsx`: le pagine del sito e i loro percorsi
- `src/pages/`: una pagina per percorso
- `src/components/`: componenti UI e sezioni
- `src/config/site.json`: contatti e impostazioni del sito (letti da `src/config/site.ts`)
- `src/lib/translations.ts`: testi in italiano e inglese
- `src/index.css`: stile globale e utility
- `public/`: asset statici (immagini, logo)

## Note
- Stack: React, TypeScript, Vite, Tailwind
- Avvio locale: http://localhost:5173
