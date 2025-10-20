export interface Gebruiker {
  id: number;
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export const GEBRUIKERS: Gebruiker[] = [
  {
    id: 1,
    username: 'abc',
    email: 'abc@email.com',
    password: 'abcww',
    firstName: 'ab',
    lastName: 'cdef',
  },
  {
    id: 2,
    username: 'johnD',
    email: 'john.doe@hotmail.com',
    password: 'jdww',
    firstName: 'john',
    lastName: 'doe',
  },
  {
    id: 3,
    username: 'jane',
    email: 'jane.doe@hotmail.com',
    password: 'janeww',
    firstName: 'jane',
    lastName: 'doe',
  },
];

export interface Personage {
  id: number;
  firstName: string;
  lastName: string;
  foto: string;
  bio: string;
}

export const PERSONAGES: Personage[] = [
  {
    id: 1,
    firstName: 'john',
    lastName: 'doe',
    foto: '/john.png',
    bio: 'Dit is de bio van John Doe',
  },
  {
    id: 2,
    firstName: 'jane',
    lastName: 'doe',
    foto: '/jane.png',
    bio: 'Dit is de bio van Jane Doe',
  },
  {
    id: 3,
    firstName: 'jake',
    lastName: 'doe',
    foto: '/jake.png',
    bio: 'Dit is de bio van Jake Doe',
  },
];
