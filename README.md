# LIA-sökaren

LIA-sökaren är en webbsida där studenter kan hitta LIA-platser (praktik). Sidan listar annonser från en JSON-fil och låter användaren filtrera, spara favoriter och lägga in egna platser. Projektet görs i kursen Arbetsmetodik 2 (FE26).

Sidan är byggd i ren HTML, CSS och JavaScript. Den använder inget ramverk och ingen backend.

## Team

- Tim Pettersson
- Linn Sundén
- Carl Hörnell
- Elin Wilhelmsson
- Amira Alagha

## Funktioner

- **Annonslista:** annonserna hämtas från `internships.json` och visas som kort med företag, ort, sista ansökningsdag och tekniker. "Visa mer" visar beskrivning, antal veckor, startdatum och kontaktperson.
- **Paginering:** annonserna visas uppdelade på sidor.
- **Aktuella annonser:** annonser med passerad ansökningsdag visas inte. Kort som snart stänger får en markering.
- **Filtrera på teknik:** tekniker hämtas automatiskt från annonsdatan. Man kan välja en eller flera, och annonser med minst en av de valda teknikerna visas.
- **Mest efterfrågade tekniker:** teknikfiltret visar hur många aktuella annonser som söker varje teknik, med de vanligaste överst.
- **Filtrera på längd på LIA:** man väljer antal veckor.
- **Filtrera på ort och pendlingsavstånd:** man skriver eller väljer en ort och ett max avstånd (10, 25, 50 eller 100 km).
- **Filtren fungerar tillsammans:** teknik, längd, ort och avstånd kan kombineras. Antalet matchande annonser visas under filtren.
- **Rensa filter:** en knapp nollställer alla filter.
- **Sparade filter:** filterinställningarna sparas i webbläsaren och finns kvar när sidan laddas om.
- **Favoriter:** man kan markera annonser med ett hjärta. Favoriterna sparas i webbläsaren.
- **Egen LIA-plats:** man kan lägga till en egen plats via ett formulär. Den visas överst som ett vanligt kort, går att filtrera, göra till favorit och ta bort. Egna platser sparas i webbläsaren.
- **Felmeddelande:** om annonserna inte kan hämtas visas ett felmeddelande.
- **Responsiv layout:** sidan fungerar på både dator, mobil och surfplatta.

## Starta projektet

1. Klona repot:

   ```
   git clone https://github.com/TJPP95/Arbetsmetodik-2.git
   ```

2. Öppna mappen i VS Code.
3. Installera tillägget **Live Server** om du inte har det.
4. Klicka på **Go Live** längst ner.
5. Sidan öppnas i webbläsaren, vanligtvis på http://127.0.0.1:5500.

Sidan måste startas via en server (som Live Server). Om du öppnar `index.html` direkt i webbläsaren kan annonserna inte hämtas.

## Projektstruktur

| Fil eller mapp | Innehåll |
|----------------|----------|
| `index.html` | Sidans struktur |
| `JS/main.js` | Annonser, filter, egna platser och rendering |
| `JS/Favorites.js` | Favoritfunktionen |
| `JS/Paginering.js` | Pagineringen |
| `JS/deadline.js` | Markering av annonser som snart stänger |
| `CSS/style.css` | Utseende för sidan och filtren |
| `CSS/Favorites.css` | Utseende för favoriter |
| `CSS/Paginering.css` | Utseende för pagineringen |
| `CSS/deadline.css` | Utseende för markeringen av annonser som snart stänger |
| `CSS/header-footer.css` | Utseende för sidhuvud och sidfot |
| `Bilder/` | Bilder, till exempel loggan |
| `docs/` | Retrospektiv för sprint 1 och 2 |
| `internships.json` | Annonsdata |

## Datafilen

Annonserna ligger i `internships.json`. Filen är en lista med annonser och ändras inte av sidan. Egna annonser sparas i webbläsaren (`localStorage`) och har samma form som annonserna i filen, med tillägget `isOwn: true`.

En annons ser ut så här:

```json
{
  "id": 1,
  "title": "Frontendutvecklare (LIA)",
  "company": "Nordkod AB",
  "city": "Malmö",
  "location": { "lat": 55.6050, "lng": 13.0038 },
  "remote": false,
  "technologies": ["HTML", "CSS", "JavaScript", "React"],
  "description": "Du blir en del av ett team på fem …",
  "weeks": 10,
  "startDate": "2027-03-15",
  "applicationDeadline": "2027-01-15",
  "postedDate": "2026-11-20",
  "contact": { "name": "Sara Lindqvist", "email": "sara.lindqvist@nordkod.example" }
}
```

| Fält | Betydelse |
|------|-----------|
| `id` | Annonsens unika nummer |
| `title`, `company`, `city` | Titel, företag och ort |
| `location` | Ortens koordinater (`lat` och `lng`), används för avståndet |
| `remote` | `true` om platsen är på distans. Sådana annonser visas alltid, oavsett avstånd |
| `technologies` | Lista med tekniker som företaget söker |
| `description` | Beskrivning av platsen |
| `weeks` | Längd på LIA i veckor |
| `startDate` | Startdatum (ÅÅÅÅ-MM-DD) |
| `applicationDeadline` | Sista ansökningsdag (ÅÅÅÅ-MM-DD). Annonser där dagen passerat visas inte |
| `postedDate` | Datum då annonsen lades ut |
| `contact` | Kontaktperson med `name` och `email` |

Avståndet mellan användarens ort och annonsens ort räknas fågelvägen med funktionen `distanceInKm`.

## Teknik

- HTML, CSS och JavaScript (inget ramverk)
- `fetch` för att läsa `internships.json`
- `localStorage` för favoriter, egna annonser och filterinställningar

## Verktyg

- **Git och GitHub:** versionshantering. Varje task görs i en egen branch och mergas till `main` via en pull request som någon annan granskat.
- **VS Code med Live Server:** vi skriver koden i VS Code och kör sidan lokalt med Live Server. Git används både i terminalen och i VS Codes Source Control.
- **Trello:** Scrum-board med stories och tasks, där korten flyttas mellan kolumnerna i takt med arbetet.
- **Teams:** kommunikation i gruppen, till exempel dailys och frågor om granskning.
- **Webbläsarens utvecklarverktyg (Safari och Chrome):** felsökning av kod och layout, till exempel konsolen och mobilläget.

## Så arbetar vi

Vi arbetar enligt Scrum med två sprintar. Arbetet planeras som user stories i Trello, där varje story delas upp i tasks. Tim var scrum master för sprint 1 och Elin för sprint 2. 

- Varje kort går genom listorna TODO, DOING, TEST och DONE.
- Vi arbetar i en egen branch per kort, till exempel `feature/7-egen-plats`.
- Commit-meddelanden börjar med kortets nummer, till exempel `7.1 formulär för egen LIA-plats`.
- Varje kort får en pull request. En annan i gruppen granskar och testar PR:en och sen mergar den.
- Ett kort är klart när det är granskat, mergat och kontrollerat i `main`.
- Vi pushar inte direkt till `main`.

## Kända begränsningar

- Egna annonser, favoriter och filter sparas bara i den webbläsare där de skapades. De följer inte med till en annan dator.
- Avståndsfiltret använder koordinater från annonserna. Orter som inte finns i annonsdatan kan inte filtreras på avstånd.
