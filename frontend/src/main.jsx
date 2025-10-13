import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, Navigate } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Layout from './components/pages/Layout.jsx';
import BlogPage from './components/pages/BlogPage.jsx';
import Homepage from './components/pages/HomePage.jsx';
import MaakVerhaal from './components/pages/MaakVerhaal.jsx';
import MaakPersonage from './components/pages/MaakPersonage.jsx';
import GebruikersPage from './components/pages/GebruikerPage.jsx';
import SearchPage from './components/pages/SearchPage.jsx';
import PostPage from './components/pages/PostPage.jsx';
import VerhaalPage from './components/pages/VerhaalPage.jsx';

//TODO: verander blog door unieke ID)
const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        path: '/',
        element: <Navigate replace to='/homepage' />,
      },
      { path: 'blog', Component: BlogPage },
      {path : 'homepage', Component: Homepage},
      {path:'makeverhaal', Component: MaakVerhaal},
      {path: 'makepersonage', Component: MaakPersonage},
      {path: 'gebruiker', Component: GebruikersPage},
      {path: 'zoeken', Component: SearchPage},
      {path: 'posts', Component: PostPage},
      {path:'verhaal', Component: VerhaalPage},

    ],
  },
],
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
