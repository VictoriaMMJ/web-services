# Examenopdracht Front-end Web Development & Web Services


- Student: VICTORIA MADRUGA MONTEIRO JORGE
- Studentennummer: 202407864
- E-mailadres: <victoria.madrugamonteirojorge@student.hogent.be>

## Vereisten


Ik verwacht dat volgende software reeds geïnstalleerd is:

- [NodeJS](https://nodejs.org)
- [pnpm](https://pnpm.io)
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)

## Front-end



Maak ook een .env bestand aan in frontend, met het volgende erin:

VITE_API_URL='http://localhost:3000/api'

const baseUrl = import.meta.env.VITE_API_URL;

> Schrijf hier hoe we de applicatie starten (.env bestanden aanmaken, commando's om uit te voeren...)



## Opstarten



## Testen

> Schrijf hier hoe we de testen uitvoeren (.env bestanden aanmaken, commando's om uit te voeren...)

## Back-end

Maak een .env bestand aan (development) of een .env.test bestand aan (testing) in de webservices-project, met het volgende erin:

````bash
# General configuration
NODE_ENV=development
PORT=3000

CORS_ORIGINS=["http://localhost:5173"]
CORS_MAX_AGE=10800

# Database configuration
DATABASE_URL=mysql://devusr:devpwd@localhost:3306/site

LOG_LEVELS=["log","error","warn","debug"]
LOG_DISABLED=false

AUTH_JWT_SECRET=eensuperveiligsecretvoorindevelopment
````


## Opstarten

> Schrijf hier hoe we de applicatie starten (.env bestanden aanmaken, commando's om uit te voeren...)

## Development
  - Installeer alle dependencies met `pnpm install`
  - Zorg ervoor dat er een .env bestand is
  - Maak een databank aan met de naam site
  - Migrate met `pnpm db:migrate`
  - Seed met `pnpm db:seed`
  - Start op met `pnpm start:dev`

## Productie
  - Installeer alle dependencies met `pnpm install`
  - Zorg ervoor dat alle enviroment variabelen beschikbaar zijn
  - Maak een databank aan met de naam site
  - Migrate met `pnpm db:migrate`
  - Start op met `pnpm start`
## Testen

De test databank word gecreeërd en gedropt elke keer dat de testen gedaan worden. Je moet geen DATABASE_URL mee te geven.

  - Installeer alle dependencies met `pnpm install`
  - Zorg ervoor dat er een .env.test bestand is (Er wordt aangeraden om logging af te zetten tijdens testen)
  - Start de testen op met `pnpm test:e2e`

