# MVP: Sprøjtejournal til anlægsgartnere

**Produktnavn (arbejdstitel):** SprøjteLog  
**Mål:** Første betalende kunde på 4 uger. Kun lovpligtige felter + PDF til kunden.

---

## Kundeløfte (én sætning)

> Log sprøjtningen på 1 minut i mobilen — og send lovlig kopi til kommunen/kunden med ét tryk.

---

## Lovkrav MVP’en SKAL dække (Bilag 7)

Hver behandling:

| Felt | Påkrævet | UI |
|------|----------|-----|
| Dit CVR | Ja | Fra virksomhedsprofil |
| Kundens CVR | Ja (B2B/kommune) | Fra kundekort; skjules ved privat villa |
| Lokation | Ja | Adresse / park-navn / vejstrækning (fri tekst + gemte favoritter) |
| Dato | Ja | Default = i dag |
| Klokkeslæt | Kun ved “farlig for bier” | Valgfrit felt + note |
| Behandlet areal | Ja | m² (primært) eller ha |
| Overflade | Ja | Dropdown: græsplæne, befæstet, fortov, boldbane, natur, andet |
| Produktnavn | Ja | Søgbar liste + “tilføj eget” |
| Reg.-nr. | Ja | Gemmes med produktet |
| Dosis | Ja | Tal + enhed (ml/m², l/ha, g/m², …) |

**Også påkrævet uden for selve loggen:**
- Opbevaring min. **3 år**
- **Kopi til arealejer** (kommune/bane/virksomhed) uden unødigt ophold — **ikke** krævet til privat villahave
- Fra **2027–2029:** årlig journal skal kunne leveres elektronisk; fra **2030:** digitalt løbende

**Ikke i MVP:** indberetning til SJI (anlægsgartnere skal ikke indberette dér).

---

## Skærme (kun 6)

```
1. Login / opret konto
2. Onboarding: firmanavn + CVR + evt. logo
3. Hjem: [+ Ny sprøjtning] + seneste 10 logs
4. Ny sprøjtning (én side, mobil-first)
5. Kunder (liste + opret: navn, CVR, e-mail, type: kommune/virksomhed/privat)
6. Journal: filter periode → PDF / send e-mail
```

### Skærm 4 — Ny sprøjtning (kerne)

1. Vælg kunde (eller “privat have — ingen kopi”)
2. Lokation (seneste 5 foreslået)
3. Overflade (chips)
4. Areal (m²)
5. Produkt (søg / favorit)
6. Dosis + enhed
7. Dato (prefilled) · klokkeslæt (valgfrit)
8. **Gem** → toast “Gemt. Send kopi?” → Send / Senere

Mål: **under 60 sekunder** for rutine-job.

---

## Features INDE i MVP

- Konto + virksomhed (CVR)
- Kunder med type (kommune / virksomhed / privat)
- Produkthukommelse (navn + reg.-nr. + standarddosis)
- Opret / rediger / slet log (slet kun samme dag — ellers “fortryd” med note)
- PDF pr. periode eller pr. kunde (lovlig skabelon med alle Bilag 7-felter)
- E-mail PDF til kunde (SendGrid/Resend)
- Opbevaring af data (cloud)
- Abonnement via Stripe (14 dages gratis)

## Features UDE (bevidst)

- Kort/GPS-opmåling
- Offline-first native app
- Middeldatabasen live-integration (kan hardcode 20–50 almindelige midler først)
- Lagerstyring / indkøb
- APV / generel kemikalie-APV
- Multi-sprog
- Team-roller ud over ejer + medarbejder
- Automatisk SJI / landbrugs-integration
- AI

---

## Data-model (minimal)

```
User
Company (name, cvr)
Customer (name, cvr?, email?, type: municipality|business|private)
Product (name, regNr, defaultDose, defaultUnit)
SprayLog (
  customerId?, location, date, time?,
  areaValue, areaUnit, surface,
  productId, doseValue, doseUnit,
  copySentAt?, createdBy
)
Subscription (stripeCustomerId, status)
```

---

## Teknik (hurtigst)

| Lag | Valg |
|-----|------|
| App | Next.js (mobil web) — PWA “Tilføj til hjemmeskærm” |
| DB | Postgres (Supabase eller Neon) |
| Auth | Magic link / e-mail kode |
| Betaling | Stripe Checkout (månedligt) |
| PDF | react-pdf eller Puppeteer |
| Mail | Resend |
| Hosting | Vercel |

Én person kan bygge det. Ingen native App Store i v1.

---

## Pris

| Plan | Pris | Indhold |
|------|------|---------|
| Solo | **199 kr/md** | 1 firma, ubegrænsede logs, PDF + e-mail |
| Hold | **349 kr/md** | + op til 10 medarbejdere |

Årlig = 2 mdr gratis.  
Ingen binding. Prisen under Capptain/landbrugs-systemer — bevidst.

---

## Go-to-market (uge for uge)

### Uge 1 — validering
- Landingsside med waitlist + skærmbilleder (mock)
- Kontakt 15 anlægsgartnere (LinkedIn, Facebook “Anlægsgartnere”, Danske Anlægsgartnere-netværk)
- Spørgsmål: “Fører I sprøjtejournal på papir? Ville I betale 199/md for mobil+PDF til kommunen?”
- Mål: 5 vil teste

### Uge 2–3 — byg
- Skærme 1–6 + Stripe test mode
- 30 almindelige pesticider hardcodet (navn + reg.-nr.)
- PDF der matcher Bilag 7-tabellen

### Uge 4 — betaling
- Onboard de 5
- Ret “for langsomt / mangler produkt X”
- Tænd Stripe live
- Case: “Kommune X fik PDF samme dag”

### Salg efter launch
1. Opkald til firmaer med kommunekontrakter (de *skal* sende kopi)
2. Tilbud: gratis opsætning på 20 min over telefon
3. Partner: kemikalie-forhandlere / Maskinleverandører
4. Lille Meta-annonce når I har 3 betalende

---

## Succeskriterier

| Milepæl | Mål |
|---------|-----|
| Uge 4 | ≥ 3 betalende |
| Måned 3 | ≥ 30 betalende (~6–10k ARR) |
| Måned 6 | ≥ 80 betalende + 1 case med kommune-PDF |

Hvis I ikke kan få 5 til at teste i uge 1 → skift vinkel (fx kun “PDF til kommunen”) før I bygger mere.

---

## Senere (efter product-market fit)

1. Live opslag i Middeldatabasen  
2. Medarbejder-app med PIN  
3. Eksport CSV/XML klar til 2030-krav  
4. Kemikalie-lager + APV-add-on  
5. Samme motor til andre brancher (bane, kommune, indoor plants Bilag 8)

---

## Næste konkrete skridt

1. Godkend denne MVP-scope  
2. Lav landingsside + mock af “Ny sprøjtning”  
3. Book 5 samtaler med anlægsgartnere denne uge  
4. Først derefter: opret repo og byg  
