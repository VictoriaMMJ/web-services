import { useState } from "react";
import { PERSONAGE_DATA } from "../api/mock_folder.js";
import MiniPersonages from "./MiniPersonages.jsx";
export default function Sidebar(userid) {
  //userID filter op juiste personages
  const [personages, setPersonages] = useState(PERSONAGE_DATA);

  const [isSideBarOpen, setSideBarOpen] = useState(false);

  const toggleSideBar = () => {
    setSideBarOpen(!isSideBarOpen);
  };
  return (
    <>
      <div className="lg:hidden">
        <button className="navbar-burger flex items-center text-blue-600 p-3" onClick={toggleSideBar}>
          <svg className="block h-4 w-4 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <title>Mobile menu</title>
            <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
          </svg>
        </button>
      </div>
      <div className="hidden lg:flex lg:items-center">
        {personages.map((p) => (
          <div key={p.id}>
            <MiniPersonages foto={p.foto} voornaam={p.voornaam} achternaam={p.achternaam} />
          </div>
        ))

        }
      </div>
    </>

  );
}