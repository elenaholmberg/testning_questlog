# Questlog – E2E Testing

## Om projektet

Questlog är en webbapplikation byggd med React och TypeScript där
användaren kan samla, kategorisera och betygsätta sina spel.

Syftet med den här uppgiften är att kvalitetssäkra applikationen
med hjälp av automatiserade End-to-end-tester.

## Verktyg

- React
- TypeScript
- Vite
- Cypress
- ESLint
- Prettier
- ChatGPT

## Installation

Installera projektets beroenden:

```bash
npm install
```

Starta applikationen:

```bash
npm run dev
```

Starta Cypress i en separat terminal:

```bash
npm run cypress
```

## E2E-tester

Jag har skrivit fem tester som täcker flera användarflöden.

1. Kontrollera att spel visas på startsidan.
2. Kontrollera att filtrering på Completed fungerar.
3. Kontrollera att All återställer filtreringen.
4. Kontrollera att rätt detaljsida öppnas när man klickar på ett spel.
5. Kontrollera att det inte går att lägga till ett spel utan titel.

Det femte testet är ett negativt testfall eftersom det kontrollerar
hur applikationen hanterar en felaktig inmatning.

## Kvalitetssäkring

### ESLint

Jag har använt ESLint för att upptäcka potentiella fel i koden.
När jag körde ESLint hittade jag åtta fel som handlade om
oanvända variabler, bland annat caughtError i flera catch-block.

Jag valde ESLint eftersom det hjälper mig att upptäcka problem
som jag själv lätt kan missa.

### Prettier

Jag använder Prettier för att hålla en konsekvent kodstil genom
hela projektet. Det gör koden mer lättläst och underlättar
samarbetet med andra utvecklare.

## Användning av AI

Jag har använt ChatGPT som stöd för att skriva E2E-tester,
förstå Cypress-kommandon och felsöka tester som misslyckats.

AI fungerade bra för att ge förslag på hur testerna kunde
byggas upp och förklara vad de olika delarna av koden gjorde.

Jag behövde däremot granska och anpassa koden till mitt eget
projekt.

### Steg 6

### Test 2- Filtrering av spel

I det första förslaget på filtreringstestet började Cypress
kontrollera spelkorten innan React hade hunnit uppdatera sidan
med informationen från API:et.

Jag behövde därför komplettera testet med cy.intercept() och
cy.wait() för att invänta API-svaret och ändra hur spelkorten
kontrollerades.

## Reflektion

Jag tycker att AI har varit ett väldigt bra hjälpmedel,
framför allt för att förstå hur tester byggs upp och för att
felsöka när något inte fungerar.

Jag har samtidigt lärt mig att jag behöver förstå vad koden
gör och själv kontrollera att den testar rätt saker.

Jag har också fått en bättre förståelse för hur viktigt det
är att ta hänsyn till att data hämtas asynkront från ett API
när man skriver automatiserade tester.
