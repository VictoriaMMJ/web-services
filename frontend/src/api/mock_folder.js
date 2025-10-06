const PERSONAGE_DATA = [
  {
    id: 1,
    voornaam: "Jane",
    naam: "Doe",
    foto: "image.png",
    bio: 'Dit is mijn personage, Jane Doe.',
    eigenschappen: {},
    gebruikersid: 1,
    verhaalid: null,
  },
  {
    id: 2,
    voornaam: "John",
    naam: "Doe",
    foto: "image.png",
    bio: 'Dit is mijn personage, John Doe.',
    eigenschappen: {},
    gebruikersid: 1,
    verhaalid: null,
  },
];

const POSTS_DATA = [
  {
    id: 1,
    inhoud: "Dit is een post",
    datum: "5/10/2025",
    locatieID: null,
    personageid: 1,
    reactieOpPostId: null,
  },
  {
    id: 2,
    inhoud: "Dit is een reactie",
    datum: "5/10/2025",
    locatieID: null,
    personageid: 1,
    reactieOpPostId: 1,
  },
];

const USER_DATA = [
  {
    id: 1,
    email: "foo@bar.com",
    gebruikersnaam: "Username",
    wachtwoord: "Password",
    voornaam: "foo",
    achternaam: "bar",
  },
 
];
export {PERSONAGE_DATA, POSTS_DATA, USER_DATA};