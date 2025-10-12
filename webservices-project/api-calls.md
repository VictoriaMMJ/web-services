# Api calls


## Gebruiker
* GET /api/gebruikers
  * get gebruikers
* GET /api/gebruikers/:id
  * get gebruiker met bepaalde id
* POST /api/gebruikers
  * nieuwe gebruiker toevoegen
* PUT /api/gebruikers/:id
  * gebruiker updaten
* DELETE /api/gebruikers/:id
  * gebruiker verwijderen
* GET /api/gebruikers/:id/personages
  * get personages die geconnecteerd zijn met een bepaalde user
* GET /api/gebruikers/:id/verhalen
  * get verhalen die gemaakt zijn door een bepaalde gebruiker


## Verhaal
* GET /api/verhalen
  * get verhalen
* GET /api/verhalen/:id
  * get een bepaalde verhaal
* POST /api/verhalen
  * nieuwe verhaal maken
* PUT /api/verhalen/:id
  * verhaal updaten
* DELETE /api/verhalen/:id
  * verhaal verwijderen
* GET /api/verhalen/:id/personages
  * get personages die geconnecteerd zijn met een bepaalde verhaal
* GET /api/verhalen/:id/locaties
  * get locaties die geconnecteerd zijn met een bepaalde verhaal


## Personage
* GET /api/personages
  * get personages
* GET /api/personages/:id
  * get bepaalde personages
* POST /api/personages
  * maak personage aan
* PUT /api/personages/:id
  * update bepaalde personage
* DELETE /api/personages/:id
  * verwijder bepaalde personage
* GET /api/personages/:id/relaties
  * get de personagerelaties die bij een bepaalde personage horen
* POST /api/personages/:id/relaties/:personageID
  * maak een personagerelatie aan bij een bepaalde personage
* PUT /api/personages/:id/relaties/:personageID
  * update een personagerelatie aan bij een bepaalde personage
* GET /api/personages/:id/posts
  * get posts die horen bij een bepaalde personage



## Post
* GET /api/posts
  * get posts
* GET /api/posts/:id
  * get bepaalde post
* POST /api/posts
  * plaats een nieuwe post
* PUT /api/posts/:id
  * update een bepaalde post
* DELETE /api/posts/:id
  * verwijder een bepaalde post
* GET /api/posts/:id/like 
  * likes van een post
* POST /api/posts/:id/like/:personageId 
  * like van user toevoegen
* DELETE /api/posts/:id/like/:personageId
  * like van user verwijderen



## Locatie
* GET /api/locaties
  * get locaties
  * Gaat niet nodig zijn
* GET /api/locaties/:id
  * get bepaalde locatie
* POST /api/locaties
  * maak locatie aan
* PUT /api/locaties/:id
  * update bepaalde locatie
* DELETE /api/locaties/:id
  * verwijder bepaalde locatie
* GET /api/locaties/:id/posts
  * gaat niet nodig zijn
  * get posts die bij een bepaalde locatie horen





