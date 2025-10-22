import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, Navigate } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Layout from './components/pages/Layout.jsx';
import BlogPage from './components/pages/BlogPage.jsx';
import Homepage from './components/pages/HomePage.jsx';
import GebruikersPage from './components/pages/GebruikerPage.jsx';
import SearchPage from './components/pages/SearchPage.jsx';
import VerhaalPage from './components/pages/VerhaalPage.jsx';
import PostList from './components/post/PostsList.jsx';
import About from './components/pages/about.jsx';
import NotFound from './components/pages/NotFound.jsx';
import MaakPersonage from './components/Maak/MaakPersonage.jsx'
import maakVerhaal from './components/Maak/MaakVerhaal.jsx';

//TODO: verander blog door unieke ID)
const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        path: '/',
        element: <Navigate replace to='/posts' />,
      },
      { path: 'blog', Component: BlogPage, children:[
        { // check ofdat je gebruiker/blog inaccesble can maken met index
          path:':id', Component: BlogPage,
        },
      ] },
      {path: 'posts', Component: PostList}, // Gaat in blogpage komen, geen path
      //mogelijke alternatief: "preview" van posts maken in blogpage (top 3 recente, geen comments),  PostLists met speciefieke filtering
      // => alle posts tonen in lijst  Postlists => Posts
      // => 1 post in detail tonen met comments Post => PostDetails?
      // Deze methode zou het ook gemakkelijker maken om VerhaalPosts te creeëren,
      {path : 'homepage', Component: Homepage},
      {path: 'gebruiker', Component: GebruikersPage, children:[
        {path: 'maakPersonage', Component: MaakPersonage},
        {path:'maakVerhaal', Component: maakVerhaal},
      ]},
      {path: 'maakPersonage', element: <Navigate to='/gebruiker/maakPersonage'/>}, //mogelijke alternatief: pagina Maak met outlet maakpersonage/verhaal
      {path:'maakVerhaal', element: <Navigate to='/gebruiker/maakVerhaal'/>},
      {path: 'zoeken', Component: SearchPage},
      {path:'verhaal', Component: VerhaalPage},
      {path:'about', Component: About},
      {path: '*', Component: NotFound},

    ],
  },
],
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
