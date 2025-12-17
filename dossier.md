# Dossier

## 📋 Studentgegevens

- **Student:** Victoria Madruga Monteiro Jorge
- **Studentennummer:** 202407864
- **E-mailadres:** <victoria.madrugamonteirojorge@student.hogent.be>
- **GitHub repository:** <https://github.com/HOGENT-frontendweb/frontendweb-2526-madrugamonteirojorgevictoria>
- **Online versies:**
  - **Back-end:** <https://frontendweb-2526.onrender.com/docs>
- **Demo:** <https://hogent.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=23528402-3242-4190-a118-b3b601167998>

## 🔐 Logingegevens


### Lokale omgeving

- **E-mailadres**: <test.user@hotmail.com>
- **Wachtwoord**: userWachtwoord
- **Rol**: user

- **E-mailadres**: <test2.user@hotmail.com>
- **Wachtwoord**: userWachtwoord
- **Rol**: user

- **E-mailadres**: <admin@hotmail.com>
- **Wachtwoord**: eigenaar
- **Rol**: admin

### Online omgeving

- **E-mailadres**: <test.user@hotmail.com>
- **Wachtwoord**: user
- **Rol**: user

- **E-mailadres**: <test2.user@hotmail.com>
- **Wachtwoord**: user
- **Rol**: user

- **E-mailadres**: <admin@hotmail.com>
- **Wachtwoord**: eigenaar
- **Rol**: admin

## 📖 Projectbeschrijving

Het doel van dit project is het maken van een sociale media voor personages die door gebruikers worden aangemaakt. De doelgroep bestaat uit mensen die samen een collaboratief verhaal willen schrijven via hun personages.

Elke gebruiker kan meerdere personages aanmaken. Elk personage heeft een eigen profiel waarop berichten worden geplaatst. Personages kunnen worden gekoppeld aan één verhaal, reageren op elkaars berichten en hun onderlinge relaties beheren en aanpassen.


![ERD](https://kroki.io/erd/svg/eNptkcFugzAMhu9-CqTdQBz6DpOmSTugatql6sGAB9lCjJJA1bevQ4BmaJfE_vFvfw6XN6rtpH7JXiHvtvj9FWhApWFXnEEc4IZN72_MtoVZzkULEsXQsiaASyXlbLAjaTlusbT8z_LNnqFWDEU6vJjJ9ohaQmnHzodOckmuTM9TC8qdCRuvCFr00wCF5gYlDeZ0ZrHaUqwz6VB6lTFoqrRYkGwq2Fj5eR8pdPiKVALz5PPKkwYeXNNb9TMr0wlbZdVMUAwY1xHrR8QT6xN0eYCaEme6N8BLFknZuF6NDnayLC_LU7b_ueTDqSzzLDwYhCNNDyWHt4CjEEfsKqyrH9x_5XXHXTxSBqJF2wrhAQob2OU=)

Gebruiker: De gebruiker waarmee je ingelogt bent.

Verhaal: De verhaal die een gebruiker heeft aangemaakt. Hiermee kan je meerdere personages aan elkaar linken.

Locatie: De locaties die binnen een bepaalde verhaal voorkomen. 

Personage: De personage die een gebruiker heeft aangemaakt. Het is optioneel gelinkt aan een verhaal.

PersonageRelatie: De relatie tussen twee personages.

Post: Een post die een bepaalde personage maakt. 

## ✅ Ontvankelijkheidscriteria

- [X] Het project van Web Services voldoet aan **alle** ontvankelijkheidscriteria zoals beschreven in de rubrics.


## 🚀 Extra technologieën

Beschrijf
### Web Services


- <https://www.npmjs.com/package/multer>
  - Ik wou dat personages een mogelijkheid hadden om foto's up te loaden. Multer zorgt voor gemakkelijke manier om files te uploaden.


## 🤔 Reflectie

**Wat heb je geleerd?**

Dit is mijn eerste interactie met een backend coderen, dus het was een grote leerervaring over hoe dat het werkte. 

**Wat vond je goed aan dit project?**

Ik ben trots op mezelf voor de CurrentPersonage() decorator. Ik wou een manier vinden dat een gebruiker gemakkelijk van personage kon verwisselen. Door een extra header mee te sturen (personageId), kan ik ervoor zorgen dat de huidige personage deel is van de request.user, zonder opnieuw in te loggen.

**Wat zou je anders doen?**

Ik zou op voorhand een overzichtelijker structuur voorzien, met een duidelijke TODO lijst. Heel vaak geraakte ik in de war tijdens het project, omdat ik wist dat ik nog iets moest controleren of aanpassen, maar geen idee meer had wat het was of waar dat het was.

**Wat waren de grootste uitdagingen?**

Mijn twee grootste uitdagingen waren het implementeren van Multer en het online zetten van de databank.

**Wat zou je behouden aan de cursus?**

Heel de cursus was een duidelijke opbouw van hoe dat je een backend codeert, dus als ik ooit zoiets opnieuw zou doen, zou ik het in dezelfde stappen doen als de cursus.

**Wat zou je toevoegen/aanpassen?**

Aan de cursus zou ik niets aanpassen of toevoegen. Ik zou graag nog likes willen toevoegen aan de backend, zodat personages elkaars posts kunnen liken.
