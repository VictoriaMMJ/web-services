# Examenopdracht Front-end Web Development & Web Services

> Schrap hierboven eventueel wat niet past

- Student: VICTORIA MADRUGA MONTEIRO JORGE
- Studentennummer: 202407864
- E-mailadres: <victoria.madrugamonteirojorge@student.hogent.be>

## Vereisten

> Vul de vereisten eventueel aan

Ik verwacht dat volgende software reeds geïnstalleerd is:

- [NodeJS](https://nodejs.org)
- [pnpm](https://pnpm.io)
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)

> Je kan ook een aparte README per project (in de respectievelijke map) voorzien. Verwijs er dan hier naar.

## Front-end

## Opstarten


Maak een .env bestand aan in de webservices-project, met het volgende erin:

# General configuration
NODE_ENV=development
PORT=3000
CORS_ORIGINS=["http://localhost:5173"]
CORS_MAX_AGE=10800

# Database configuration
DATABASE_URL=mysql://root:root@localhost:3306/site

Maak ook een .env bestand aan in frontend, met het volgende erin:

VITE_API_URL='http://localhost:3000/api'

const baseUrl = import.meta.env.VITE_API_URL;

cd webservices-project
pnpm add drizzle-orm mysql2

cd frontend
pnpm install
pnpm install tailwindcss @tailwindcss/vite
pnpm add axios swr
pnpm dev
> Schrijf hier hoe we de applicatie starten (.env bestanden aanmaken, commando's om uit te voeren...)


## Testen

> Schrijf hier hoe we de testen uitvoeren (.env bestanden aanmaken, commando's om uit te voeren...)

## Back-end

## Opstarten

> Schrijf hier hoe we de applicatie starten (.env bestanden aanmaken, commando's om uit te voeren...)

## Testen

> Schrijf hier hoe we de testen uitvoeren (.env bestanden aanmaken, commando's om uit te voeren...)
