# Arras Industries - sito web

Sito statico in React, TypeScript, Vite e Tailwind, pubblicato su Vercel.
Richiede Node 22.12 o successivo (vedi `engines` in `package.json`).

## Avvio rapido

```bash
npm install
npm run dev        # http://localhost:5173
```

## Comandi

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Server di sviluppo |
| `npm run lint` | ESLint su `src/`, `scripts/` e `public/theme-init.js` |
| `npm run typecheck` | `tsc -b --noEmit`: applicazione, `vite.config.ts` e script (`// @ts-check`) |
| `npm run test` | Test unitari con Vitest (`*.test.ts` in `src/`, `*.test.mjs` in `scripts/lib/`) |
| `npm run build` | Type check, build Vite e `scripts/prerender-meta.mjs` |
| `npm run contrast` | Contrasto WCAG di ogni colore di testo di `src/index.css` sui suoi sfondi; fallisce sotto 4,5:1 |
| `npm run check` | `lint`, `test`, `contrast` e `build` in sequenza: da eseguire prima di ogni rilascio |
| `npm run smoke` | Test nel browser sulla build in `dist/` (serve Chrome installato) |
| `npm run og` | Rigenera le immagini di condivisione in `public/images/og/` (serve Chrome installato) |
| `npm run preview` | Serve `dist/` in locale |

`npm run smoke -- 4180` usa un'altra porta (predefinita: 4175); un secondo argomento indica una
cartella di build diversa da `dist`.

## Cosa fa la build

`vite build` scrive un solo `index.html` con i meta tag vuoti. `scripts/prerender-meta.mjs` lo
trasforma in:

- un file HTML per pagina (`dist/gestionali/index.html` e così via) con titolo, descrizione,
  canonical, tag Open Graph, JSON-LD completo, precaricamento degli script della pagina e dei due
  font, e un blocco `<noscript>` con titolo, descrizione, link alle pagine e contatti;
- `dist/404.html`, con `noindex` e senza canonical;
- `dist/sitemap.xml`.

I dati vengono da `src/seo/`, lo stesso modulo che le pagine usano nel browser: un titolo o una
descrizione si scrive una volta sola, nei file di `src/content/`.

La build si ferma con un errore se:

- un percorso del router non ha i dati SEO in `src/seo/routes.ts`, o viceversa;
- in `index.html` manca uno dei segnaposto da compilare;
- un'immagine citata nei meta tag non esiste in `dist/` (per le immagini di condivisione: `npm run og`);
- nei file prodotti compare un indirizzo email estraneo al dominio del sito, un trattino lungo
  (U+2013, U+2014) o un indirizzo `http://`.

## Struttura

- `src/router.tsx`: i percorsi del sito e le pagine che li servono
- `src/pages/`: una pagina per percorso, solo composizione
- `src/content/`: i testi delle pagine, in italiano e inglese
- `src/lib/translations.ts`: i testi condivisi (menu, footer, modulo di contatto, donazioni)
- `src/lib/`: dati (progetti, pubblicazioni, team) e funzioni pure, con i loro test
- `src/seo/`: dati SEO di ogni pagina e costruzione del JSON-LD
- `src/components/`, `src/layouts/`: componenti e struttura comune
- `src/config/site.json`: contatti, dati legali e donazioni (letto da `src/config/site.ts` e dallo
  smoke test)
- `src/config/navigation.ts`: le pagine elencate nei menu, una volta sola per header, menu mobile,
  footer, pagina 404 e blocco `<noscript>`
- `src/index.css`: colori, caratteri e classi di utilità
- `scripts/`: script di build e di controllo; le funzioni pure sono in `scripts/lib/`
- `public/`: file statici
- `design-archive/`: materiale non pubblicato (i render 3D del vecchio sito); non entra nella build

## Variabili d'ambiente

Vedi `.env.example`. Sono entrambe facoltative.

| Variabile | Valore predefinito | Uso |
|---|---|---|
| `VITE_SITE_URL` | `origin` in `site.json` | Origine usata per canonical, Open Graph, JSON-LD e sitemap |
| `VITE_PAYPAL_DONATION_URL` | `donations.paypalFallbackUrl` in `site.json` | Pagina PayPal delle donazioni |

Su Vercel, `VERCEL_ENV=preview` rende `noindex` tutte le pagine dell'anteprima e
`VERCEL_GIT_COMMIT_SHA` fornisce la revisione mostrata nel footer.

## Immagini di condivisione

Le immagini Open Graph (1200x630, una per pagina) sono scritte da `scripts/og-cards.mjs`: titolo
della pagina, logo, colori di `src/index.css` e, per "Chi siamo", i ritratti del team. Nessun testo
è scritto nello script. I file sono nel repository: vanno rigenerati con `npm run og` dopo aver
cambiato un titolo, la palette, il logo o i ritratti.

## Aggiungere una pagina

1. Scrivere i testi in `src/content/` e la pagina in `src/pages/`.
2. Aggiungere il percorso a `src/router.tsx` e a `src/seo/routePaths.ts`.
3. Aggiungere i dati SEO in `src/seo/pages/` e registrarli in `src/seo/routes.ts` (il type check
   segnala il percorso mancante).
4. Se la pagina va nel menu, aggiungerla a `NAV_LINKS` in `src/config/navigation.ts` (con
   `footerOnly` se va solo nel footer) e la sua etichetta a `nav` in `src/lib/translations.ts`.
5. Eseguire `npm run og` per creare la sua immagine di condivisione.

La build controlla i punti 2, 3 e 5; sitemap e file HTML si aggiornano da soli.

## Deploy

Il sito è servito da Vercel come insieme di file statici, senza riscritture: ogni percorso ha il suo
`index.html` e gli indirizzi sconosciuti ricevono `404.html` con stato 404. `vercel.json` contiene:

- `trailingSlash: false`: `/gestionali/` reindirizza a `/gestionali`;
- il reindirizzamento da `www` al dominio principale;
- le intestazioni di sicurezza, tra cui la Content-Security-Policy. La policy non ammette script
  inline né risorse esterne: lo smoke test la applica alle pagine, quindi una modifica che la
  viola compare lì come errore di console;
- la cache: `/static/` (file con hash) per un anno, immagini per una settimana.

Dopo una modifica a `vercel.json`, controllare su un'anteprima:

```bash
P=https://<anteprima>.vercel.app
curl -sI $P/gestionali            | head -1   # 200
curl -sI $P/gestionali/           | head -1   # 308, Location: /gestionali
curl -sI $P/pagina-che-non-esiste | head -1   # 404
curl -sI $P/static/non-esiste.js  | head -1   # 404
curl -s  $P/pagina-che-non-esiste | grep -c 'noindex'            # 1
curl -sI $P/ | grep -i -E 'content-security-policy|strict-transport'
```
