# SprøjteLog

Digital sprøjtejournal til anlægsgartnere (Bilag 7).  
Log sprøjtning på mobilen → PDF/e-mail-kopi til kommune/kunde.

**GitHub:** https://github.com/Thecreepymother/sproejtelog

## Kør lokalt

```bash
npm install
npm run dev
```

Åbn [http://localhost:3000](http://localhost:3000).

1. Opret konto med e-mail  
2. Indtast firmanavn + CVR  
3. Tilføj kunde → Ny sprøjtning → Download PDF under Journal  

Data gemmes i browseren (`localStorage`) i denne MVP.

## Admin-profil (MVP)

Der er en indbygget admin-konto med lokal adgangskode (kun til demo — ikke produktionssikkerhed).

1. Gå til **Log ind**
2. E-mail: `admin@sproejtelog.dk`
3. Adgangskode: `admin123`
4. Du lander direkte i appen (firma oprettes automatisk)
5. Åbn fanen **Admin** i bundmenuen

På `/app/admin` kan du:

- Se oversigt (antal logs, kunder, produkter)
- Se firmainfo
- Liste / redigere / slette produkter (navn + reg.-nr. + bifare)
- Nulstille til seed-produkter
- Rydde demo-data (kunder + logs + seed-produkter)
- Eksportere al data som JSON

Almindelige brugere ser **ikke** Admin-fanen.

## Hvad er med

- Landing, login, onboarding
- Ny sprøjtning (lovpligtige Bilag 7-felter)
- Kunder (kommune / virksomhed / privat)
- Journal + PDF + mailto-kopi
- Seedede pesticidprodukter med reg.-nr. fra Middeldatabasen
- Admin-panel (kun for admin-konto)

## Docs

- [mvp-sproejtejournal.md](mvp-sproejtejournal.md)
- [underbranche-valg.md](underbranche-valg.md)
- [anbefaling-marked.md](anbefaling-marked.md)
- [hurtig-start.md](hurtig-start.md)
- [outreach-anlaegsgartnere.md](outreach-anlaegsgartnere.md) — outreach + interview til 199 kr/md

## Prisidé

199 kr/md

## Deploy (Vercel)

CLI er installeret via `npx vercel`, men denne maskine er **ikke logget ind** (`vercel whoami` → Logged out). Anonym midlertidig deploy fejler desuden på Windows med `EPERM symlink` i Vercel’s lokale builder-cache.

### Anbefalet: GitHub → Vercel (live URL)

1. Åbn [https://vercel.com/new](https://vercel.com/new) og log ind (GitHub)
2. Importér repoet **Thecreepymother/sproejtelog**
3. Framework: Next.js (auto) — Deploy
4. Kopiér production-URL (fx `https://sproejtelog.vercel.app`)

### Alternativ: CLI

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npx vercel login
npx vercel --prod --yes
```

Efter login kan du også linke projektet til GitHub i Vercel-dashboardet for auto-deploy på push.
