# LIA-sökaren

En webbsida där studerande på yrkeshögskolan kan se alla LIA-annonser på ett ställe, sålla på pendlingsavstånd och teknik, och se vad som snart stänger.

Projektet är ett grupparbete i kursen Arbetsmetodik 2 (FE26).

## Teamet

- Tim Pettersson
- Linn Sunden
- Carl Hörnell
- Elin Wilhelmsson
- Amira Alagha

## Vad produkten gör

Sidan läser annonser från `internships.json` och visar dem i en lista. Status per story uppdateras efter varje sprint.

| Nr | Story | Status |
| ---- | ------- | -------- |
| 1 | Visa aktuella LIA-annonser | Pågår |
| 2 | Filtrera på pendlingsavstånd | Ej påbörjad |
| 3 | Filtrera på teknik | Ej påbörjad |
| 4 | Se vad som stänger snart | Ej påbörjad |
| 5 | Kom ihåg mina inställningar | Ej påbörjad |
| 6 | Spara intressanta annonser | Ej påbörjad |
| 7 | Mest efterfrågade tekniker | Ej påbörjad |
| 8 | Lägg in en egen plats | Ej påbörjad |
| 9 | Sök ort med fritext (frivillig) | Ej påbörjad |

Hela backloggen med acceptanskriterier finns i [docs/backlog.md](docs/backlog.md).

## Så kör du projektet

Sidan använder `fetch` för att läsa datafilen, så den måste köras via en webbserver och inte öppnas direkt som en fil.

1. Klona repot:

   ```
   git clone https://github.com/TJPP95/Arbetsmetodik-2.git
   ```

2. Öppna mappen i VS Code.
3. Installera tillägget **Live Server** om du inte har det.
4. Klicka på **Go Live** nere till höger i VS Code. Sidan öppnas i webbläsaren, vanligtvis på <http://127.0.0.1:5500>.

Inget ramverk, ingen backend och ingen databas behövs. Inställningar och egna annonser sparas i webbläsarens `localStorage`.

## Så är datafilen uppbyggd

Annonserna ligger i `internships.json`, som är en lista med 120 annonser. Filen ändras aldrig av oss. Annonser som användaren lägger in själv sparas i `localStorage` med samma form.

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

| Nyckel | Betydelse |
| -------- | ----------- |
| `id` | Unikt nummer för annonsen |
| `title` | Rubrik |
| `company` | Företagets namn |
| `city` | Ort |
| `location` | Ortens koordinater (`lat` och `lng` i grader), används för avståndet |
| `remote` | `true` om rollen är på distans |
| `technologies` | Lista med tekniker som företaget efterfrågar |
| `description` | Beskrivning av LIA-platsen |
| `weeks` | Antal veckor |
| `startDate` | Startdatum, ISO-format (ÅÅÅÅ-MM-DD) |
| `applicationDeadline` | Sista ansökningsdag, ISO-format |
| `postedDate` | Datum då annonsen lades upp, ISO-format |
| `contact` | Kontaktperson med `name` och `email` |

## Verktyg vi använder

- **Git** för versionshantering. Varje task görs i en egen branch med små commits.
- **GitHub** för repot och pull requests. Alla ändringar granskas av någon annan i teamet innan de går in i `main`.
- **VS Code** som utvecklingsmiljö, med tillägget Live Server för att köra sidan.
- **Trello** för vår scrum-board.

## Så arbetar vi

### Scrum-board

Vi använder en Trello-board med kolumnerna Backlog, Sprint, TODO, DOING, TEST, DONE och DONE (stories). Stories och tasks är numrerade (story 1, tasks 1.1, 1.2 …) så att det syns vilken story en task hör till.

- En task flyttas från TODO till DOING när någon börjar.
- Den flyttas till TEST när en pull request är öppen och någon annan testar.
- Den flyttas till DONE när den är mergad i `main`.
- När alla tasks i en story är klara flyttas storyn till DONE (stories).

### Git-flöde

- `main` ska alltid fungera. Ingen pushar direkt till `main`.
- Varje task görs i en egen branch med namnet `feature/<task-nummer>-<beskrivning>`, till exempel `feature/1.2-hamta-data`.
- Vi committar ofta, efter varje litet delmoment. Commit-meddelandet säger vad ändringen gör och varför.
- Innan en pull request öppnas hämtar vi `main` och mergar in den i vår branch, så att eventuella konflikter löses i branchen och inte i `main`.
- Varje pull request granskas och testas av någon annan i teamet. Först därefter mergas den.

### Definition of done

**En task är klar när**

- koden ligger i en egen feature branch och har mergats till `main` via en pull request som någon annan i teamet har granskat
- någon annan än författaren har testat ändringen i branchen innan merge
- det fungerar i `main` efter merge, inte bara i branchen
- det inte visas några fel i webbläsarens konsol
- kortet på Trello-tavlan är flyttat till DONE

**En story är klar när**

- alla tasks som hör till storyn är i DONE
- alla acceptanskriterier på story-kortet är uppfyllda
- storyn går att demonstrera på sprint review
- kortet är flyttat till DONE (stories)

### Scrum-händelser

Vi har daily varje arbetsdag, planning i början av varje sprint, review inför klassen i slutet av varje sprint och en retrospektiv efter varje review. Det som beslutas på retrospektiven skrivs ned i `docs/retro-sprint-1.md` och `docs/retro-sprint-2.md`. Scrum master roterar mellan sprintarna.

## Mappstruktur

```
index.html          Sidans struktur
style.css           Utseende
main.js             Programkoden
internships.json    Annonserna (ändras aldrig)
docs/               Backlog och retrospektiv
```

## Vad som inte fungerar

Fylls i sist.
