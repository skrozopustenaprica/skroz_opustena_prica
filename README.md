# Skroz Opuštena Priča

Sajt napravljen u [Astro](https://astro.build) (statički, bez dodatnih biblioteka).

## Struktura

```
public/images/logo.png     logo (fajlovi iz public/ idu na sajt bez izmena)
src/layouts/Layout.astro   header, footer i dugme za svetli/tamni mod
src/pages/index.astro      sadržaj početne stranice
src/styles/global.css      boje i stilovi
astro.config.mjs           Astro podešavanja
package.json               skripte i zavisnosti
```

## Lokalno pokretanje

Treba ti Node.js 18.20 ili noviji (preporuka: 22).

```
npm install
npm run dev
```

Sajt se otvara na http://localhost:4321.

## Cloudflare Pages

1. Workers & Pages, pa Create, pa Pages, pa Connect to Git i izaberi ovaj repozitorijum.
2. Build podešavanja:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Save and Deploy. Sajt dobija adresu `ime-projekta.pages.dev`.
4. Domen: u projektu otvori **Custom domains** i dodaj svoj domen.

Svaki novi commit na `main` automatski objavljuje novu verziju.

// nesto bezveze
