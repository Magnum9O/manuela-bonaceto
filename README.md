# Sito Manuela Bonaceto — Personal Trainer

Sito monopagina statico: Astro + Tailwind, pubblicato su GitHub Pages.

## Lavorarci

```powershell
npm install
npm run dev      # anteprima su http://localhost:4321
npm run build    # genera dist/
```

| Cosa vuoi cambiare | Dove |
|---|---|
| Testi, servizi, prezzi, testimonianze, contatti, IG, WhatsApp | `src/data/site.ts` |
| Foto hero (Manuela) | `src/assets/chi-sono.jpg` |
| Foto dei pilastri / gravidanza | `src/assets/<nome>.jpg`, richiamate da `foto: '<nome>'` in `site.ts` |
| Galleria (nascosta se vuota) | file in `src/assets/galleria/` (ordine alfabetico: `01-...`, `02-...`) |
| Testimonianze (nascoste se vuote) | `testimonianze` in `site.ts` |

Le foto attuali sono ritagliate dagli screenshot della presentazione Kyma Lab (bassa risoluzione):
appena arrivano gli originali, basta sovrascrivere i file con lo stesso nome.
| Colori e font | `src/styles/global.css` (blocco `@theme`) |
| Layout delle sezioni | `src/pages/index.astro` |

Le foto vengono ridimensionate e convertite in WebP in automatico al build.
Gli originali grezzi vanno in `materiale/` (ignorata da git).

Ogni `git push` su `main` pubblica il sito (workflow `.github/workflows/deploy.yml`).

## Dominio e porting

Il dominio **non è nel codice**. Sta in due impostazioni del repo GitHub:

1. **Settings → Secrets and variables → Actions → Variables**: `SITE_URL` = `https://<dominio>`
2. **Settings → Pages → Custom domain**: `<dominio>`
3. DNS: record `CNAME <dominio> → <utente-github>.github.io` (su Cloudflare: *DNS only*, nuvola grigia)

Per passare a un dominio di Manuela: cambia questi tre punti. Per passare il repo a lei:
*Settings → Transfer ownership*, poi rifai i punti 1–3 sul nuovo account.
Il sito è statico (`dist/`), quindi gira anche su Netlify, Cloudflare Pages o qualsiasi hosting.

## Privacy

Nessun cookie, nessun analytics, nessun form, font self-hosted (niente Google Fonts da CDN).
Se aggiungi analytics o embed di Instagram, aggiorna `src/pages/privacy.astro`.
