// src/components/Navbar.jsx
import { NavLink, Link } from 'react-router';
import { useState } from 'react';

const NavItem = ({ to, children, options }) => {
  return (
    <li className="mb-1">
      <NavLink className={`text-gray-400 rounded  aria-[current=page]:text-blue-800 ${options}`}
        to={to}>{children}</NavLink>
    </li>
  );
};

const Logo = () => {
  return (
    <Link to="/transactions" className="mr-auto flex items-center space-x-2 text-blue-600 hover:text-blue-800">
      <span className="font-semibold text-lg">Budget</span>
    </Link>
  );
};

export default function Navbar() {

  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };
  //TODO fix de flex van de nav items
  // Denk na over ipv 2 aparte maak paginas, 1 maak pagina die in 2 is gesplitst
  return (
    <>
      <nav className="relative px-4 py-4 flex bg-gray-200">
        <div className="lg:hidden">
          <button className="navbar-burger flex items-center text-blue-600 p-3" onClick={toggleNavbar}>
            <svg className="block h-4 w-4 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <title>Mobile menu</title>
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
            </svg>
          </button>
        </div>

        <div className='hidden lg:flex lg:mx-auto lg:justify-between  lg:w-auto lg:space-x-6'>
          <NavItem to="/homepage"> Homepage</NavItem>
          <NavItem to="/zoeken"> Zoeken</NavItem>
          <NavItem to="/gebruiker"> Gebruiker</NavItem>
          <NavItem to="/blog"> Personage</NavItem>
          <NavItem to="/verhaal">Verhaal</NavItem>
          <NavItem to="/makeverhaal">maak Verhaal</NavItem>
          <NavItem to="/makepersonage">maak personage</NavItem>
        </div>

      </nav>
      <div className={`navbar-menu relative z-50 ${isNavbarOpen ? 'block' : 'hidden'}`}>
        <div className="navbar-backdrop fixed inset-0 bg-gray-800 opacity-25"></div>
        <nav className="fixed top-0 left-0 bottom-0 flex flex-col w-5/6
        max-w-sm py-6 px-6 bg-white border-r overflow-y-auto space-between">
          <div className="flex items-center mb-8">
            <button onClick={toggleNavbar} className="navbar-close" >
              <svg className="h-6 w-6 text-gray-400 cursor-pointer hover:text-gray-500"
                xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div>
            <ul>
              <NavItem to="/homepage" options="block p-4 text-sm font-semibold"> Homepage</NavItem>
              <NavItem to="/zoeken" options="block p-4 text-sm font-semibold"> Zoeken</NavItem>
              <NavItem to="/gebruiker" options="block p-4 text-sm font-semibold"> Gebruiker</NavItem>
              <NavItem to="/blog" options="block p-4 text-sm font-semibold"> Personage</NavItem>
              <NavItem to="/verhaal" options="block p-4 text-sm font-semibold">Verhaal</NavItem>
              <NavItem to="/makeverhaal" options="block p-4 text-sm font-semibold">maak Verhaal</NavItem>
              <NavItem to="/makepersonage" options="block p-4 text-sm font-semibold">maak personage</NavItem>
            </ul>
          </div>

        </nav>
      </div>
    </>
  );
}

