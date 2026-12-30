# prandiumede.nl

Website van Lunchroom Prandium Ede. Gewone HTML, CSS en JavaScript, zonder build-stap of andere pakketten. Gehost via Cloudflare (instellingen in `wrangler.jsonc` en `_headers`).

## Pagina's

| Adres | Bestand |
|---|---|
| `/` | `index.html` |
| `/menukaart/` | `menukaart/index.html` |
| `/catering/` | `catering/index.html` |
| `/contact/` | `contact/index.html` |
| `/privacy/` | `privacy/index.html` |
| niet gevonden | `404.html` |

Oude links van de vorige site (zoals `prandiumede.nl/#menukaart`) sturen automatisch door naar de nieuwe pagina's.

## Veelvoorkomende wijzigingen

- **Prijzen of gerechten:** in `menukaart/index.html`. Elk gerecht is een `<li class="dish">` met de naam, de prijs en de beschrijving. De favorieten op de homepagina staan in `index.html`.
- **Openingstijden:** in `assets/site.js` bovenaan (`const H`), in de lijsten met `data-week` in `index.html` en `contact/index.html`, en in de voettekst van elke pagina. Ook in het blok `application/ld+json` in `index.html` voor Google.
- **Telefoonnummer of adres:** zoek op `0318 256 104` of `Bellestein 99` in alle `.html`-bestanden.
- **Formulieren:** berichten gaan via formsubmit.co naar `info@prandiumede.nl` (instelling bovenaan `assets/site.js`).
- **Foto's:** zie `FOTOGRAFIE.md`.

## Ontwerp

- Kleuren: graniet `#1A1612`, suiker `#F7F3EC`, amandel `#EDE3D3`, honing `#D0912F` (tekst op licht: `#8A5612`), munt `#2F6B53` voor ‘nu open’.
- Letters: Brygada 1918 (koppen) en Figtree (tekst en menukaart). Ze staan zelf op de server in `assets/fonts/`, dus er gaat niets naar Google.
- Het woordmerk gebruikt klassieke Romeinse hoofdletters (Cinzel), net als het uithangbord, omgezet naar een SVG-vorm (`img/prandium-wordmark.svg`). Er is dus geen extra lettertype voor nodig.
- Bewegingen respecteren de instelling ‘minder beweging’ van de bezoeker.
