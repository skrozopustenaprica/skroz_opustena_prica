# Skroz Opuštena Priča

Sajt napravljen u [Astro](https://astro.build). Tekstove pišeš u Pages CMS-u, a sajt se sam objavljuje preko Cloudflare-a.

## Kako objaviti tekst

1. Otvori https://app.pagescms.org i izaberi ovaj repozitorijum.
2. **Tekstovi**, pa **Novi tekst**. Upiši naslov, datum, kratak opis i tekst.
3. **Save**. Za minut-dva je tekst na sajtu.

**Važno:** u **Kratak opis** idu samo 1-2 rečenice (to se vidi na kartici). Ceo tekst ide u polje **Tekst**.

**Ritam teksta:** Enter pravi novi pasus (razmak), Shift+Enter novi red unutar pasusa. Kucaj `/` za naslov, citat, listu ili razdvajač (✦ ✦ ✦). Bold i italik su na označenom tekstu (Ctrl+B / Ctrl+I).

Ako uključiš polje **Nacrt**, tekst se čuva, ali se ne vidi na sajtu.

Tekst "Ko smo mi?" na početnoj menjaš u istom editoru, pod **Ko smo mi (početna strana)**.

## Struktura

```
.pages.yml                      podešavanje Pages CMS editora
src/content/tekstovi/           tvoji tekstovi (jedan .md fajl = jedan tekst)
src/content/stranice/           tekst "Ko smo mi?"
src/data/mreze.ts               linkovi ka društvenim mrežama
src/pages/index.astro           početna strana
src/pages/tekstovi/             lista tekstova i stranica jednog teksta
src/layouts/Layout.astro        header, footer i dugme za svetli/tamni mod
src/styles/global.css           boje i stilovi
public/images/logo.png          logo
public/images/tekstovi/         slike za tekstove
astro.config.mjs                Astro podešavanja
wrangler.jsonc                  Cloudflare podešavanje
```

## Lokalno pokretanje (nije obavezno)

Treba ti Node.js 18.20 ili noviji.

```
npm install
npm run dev
```

## Cloudflare

Build command: `npm run build`. Svaki commit na `main` automatski objavljuje novu verziju.
