const PERSONAGE_DATA = [
  {
    id: 1,
    firstName: "Jane",
    lastName: "Doe",
    foto: "image.png",
    bio: 'Dit is mijn personage, Jane Doe.',
    gebruikersid: {
      id: 1,
      email: "foo@bar.com",
      username: "Username",
      password: "Password",
      firstName: "foo",
      lastName: "bar",
    },
    verhaalid: null,
  },
  {
    id: 2,
    firstName: "John",
    lastName: "Doe",
    foto: "image.png",
    bio: 'Dit is mijn personage, John Doe.',
    gebruiker: {
      id: 1,
      email: "foo@bar.com",
      username: "Username",
      password: "Password",
      firstName: "foo",
      lastName: "bar",
    },
    verhaalid: null,
  },
];

const POSTS_DATA = [
  {
    id: 1,
    inhoud: "Dit is een post",
    datum: "5/10/2025",
    locatieID: null,
    personage:{
      id: 1,
      firstName: "Jane",
      lastName: "Doe",
      foto: "image.png",
      bio: 'Dit is mijn personage, Jane Doe.',
      gebruikersid: {
        id: 1,
        email: "foo@bar.com",
        username: "Username",
        password: "Password",
        firstName: "foo",
        lastName: "bar",
      },
      verhaalid: null,
    },
    reactieOpPostId: null,
  },
  {
    id: 2,
    inhoud: "Dit is een reactie",
    datum: "5/10/2025",
    locatieID: null,
    personage:{
      id: 2,
      firstName: "John",
      lastName: "Doe",
      foto: "image.png",
      bio: 'Dit is mijn personage, John Doe.',
      gebruiker: {
        id: 1,
        email: "foo@bar.com",
        username: "Username",
        password: "Password",
        firstName: "foo",
        lastName: "bar",
      },
      verhaalid: null,
    },
    reactieOpPostId: 1,
  },
];

const USER_DATA = [
  {
    id: 1,
    email: "foo@bar.com",
    username: "Username",
    password: "Password",
    firstName: "foo",
    lastName: "bar",
  },
 
];
export {PERSONAGE_DATA, POSTS_DATA, USER_DATA};