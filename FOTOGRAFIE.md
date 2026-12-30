# Fotografie voor prandiumede.nl

Alle foto's op de site zijn echte foto's van Prandium: van het eigen Instagram-account (@prandium_ede) en van de foto's die de eigenaar zelf op Google Maps heeft gezet. Er staat geen stockfoto en geen AI-beeld op de site. De foto's zijn bijgesneden en in één warme kleurstijl gezet, zodat ze bij elkaar passen.

De foto's zijn wel met een telefoon gemaakt. Ze zijn daardoor niet groter dan ongeveer 800 pixels breed. Een korte fotoshoot in de zaak maakt de site nog sterker. Hieronder staat wat je dan fotografeert en welke bestanden je vervangt.

## De stijl

- **Dichtbij.** De textuur moet het werk doen: de glans op de bechniga, de korst van de ghriba, de lagen van de msamen, het gekruide gehakt in het stokbrood.
- **Warm daglicht.** Fotografeer bij het raam, niet onder de ledverlichting van de vitrine. Zet de flitser uit.
- **Echt.** Gewoon wat er die dag op de toonbank ligt, op de eigen schalen, het eigen papier en het eigen hout. Niets neerzetten wat je niet verkoopt.
- **Rustige achtergrond.** Het zwarte graniet van de toonbank of het eikenhout. Geen blikjes of merken in beeld.
- **Eén onderwerp per foto.** Liever drie losse foto's dan één volle foto.

## Shotlist en bestanden

Elke foto staat in de map `img/` in twee formaten (`.avif` en `.webp`) en twee breedtes. Vervang je een foto, lever dan dezelfde verhouding aan en houd de bestandsnaam gelijk.

| Plek op de site | Bestandsnaam | Verhouding | Wat fotograferen |
|---|---|---|---|
| Home, hero: ontbijt | `hero-ontbijt` | 17:10 (liggend) | Een stapel msamen van dichtbij |
| Home, hero: patisserie | `hero-patisserie` | 17:10 | Bechniga of ander gebak, heel dichtbij |
| Home, hero: lunch | `hero-lunch` | 17:10 | Een doorgesneden stokbroodje of panini |
| Home, over Prandium | `toonbank` | 16:9 | De toonbank in de ochtend |
| Home en hero mobiel: bakkerij | `bechniga`, `ghriba`, `msamen` | 4:5 (staand) | Elk een eigen product |
| Home, bakkerij | `espresso` | 4:5 | Koffie of muntthee in de zaak |
| Home, bakkerij | `koekjesschaal` | 6:5 | Een volle schaal koekjes van bovenaf |
| Home, favorieten | `stokbrood` | 4:5 | Het mooiste broodje van de kaart |
| Home, catering | `vitrine-schalen` | 16:9 | Schalen in de vitrine |
| Home en contact | `winkel` | 9:10 | De gevel met het uithangbord, bij daglicht |
| Catering, bovenaan | `vitrine-staand` | 4:5 | Een schaal voor catering |
| Catering, schalen | `broodje-lunch`, `bastila`, `koekjesschaal` | 1:1 | Lunchschaal, hartige schaal, zoete schaal |

## Een foto vervangen

1. Snijd de foto bij in de verhouding uit de tabel, minimaal 1200 pixels breed.
2. Maak er een `.webp`- en een `.avif`-bestand van, bijvoorbeeld met squoosh.app (gratis, in de browser).
3. Sla ze op met precies dezelfde naam als de oude bestanden, bijvoorbeeld `img/stokbrood-800.webp` en `img/stokbrood-800.avif`. Doe dat ook voor de kleinere versie (bijvoorbeeld `stokbrood-480`).
4. Zet de wijziging op GitHub. Cloudflare zet de site automatisch opnieuw online.
