[README.md](https://github.com/user-attachments/files/29672672/README.md)
# LUNERO — Website

Schlichte, weisse One-Page-Website für die LUNERO Sonnenbrillen (Urban Square · Noir / Amber / Azure).
Reines HTML/CSS/JS in einer Datei — keine Build-Tools nötig.

## Live schalten (GitHub Pages)

1. Neues Repository auf GitHub erstellen, z. B. `lunero`.
2. `index.html` hochladen (Datei reinziehen → Commit).
3. **Settings → Pages → Source: `main` / root → Save.**
4. Nach ~1 Min. ist die Seite unter `https://DEIN-NAME.github.io/lunero/` erreichbar.

## Anpassen (alles im `index.html`)

Suche im Code nach `TODO:` — dort stehen die Stellen zum Ändern:

- **Shopify-Links** — echte Produkt-/Checkout-URLs bei den „In den Warenkorb"- und „Shop"-Buttons eintragen.
- **Preise** — im Abschnitt `<!-- COLLECTION -->` und `<!-- BUNDLE -->` (aktuell CHF 79.– / Trio CHF 199.–).
- **Social-Links** — Instagram / TikTok im Footer.
- **Newsletter** — Feld an Web3Forms oder Shopify anbinden.

## Echte Produktfotos statt SVG

Die Brillen sind aktuell als saubere SVG-Grafiken gezeichnet (funktioniert sofort).
Zum Ersetzen: Bild ins Repo legen (z. B. `img/amber.jpg`) und das jeweilige `<svg class="glasses">…</svg>`
durch `<img class="glasses" src="img/amber.jpg" alt="Amber">` tauschen.

## Design

- Hintergrund: Weiss · Akzent: Messing-Gold (`#b28c4f`)
- Schrift: Cormorant Garamond (Headlines) + Jost (Text)
- Effekte: Hero-Reveal, Scroll-Einblendungen, Hover auf Karten, Lauftext
