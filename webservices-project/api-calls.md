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
  * maak een personagerelatie aan bij een bepaalde personage
* DELETE /api/personages/:id/relaties/:personageID
  * update een personagerelatie aan bij een bepaalde personage





## Post
* GET /api/posts
  get alle posts
* GET /api/posts/:id
  * get bepaalde post
* POST /api/posts
  * plaats een nieuwe post
* PUT /api/posts/:id
  * update een bepaalde post
* DELETE /api/posts/:id
  * verwijder een bepaalde post




## Locatie
* GET /api/locaties/:id
  * get bepaalde locatie
* POST /api/locaties
  * maak locatie aan
* PUT /api/locaties/:id
  * update bepaalde locatie
* DELETE /api/locaties/:id
  * verwijder bepaalde locatie





