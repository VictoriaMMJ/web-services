import { useState } from "react";
import { PERSONAGE_DATA } from "../api/mock_folder.js";
import MiniPersonages from "./MiniPersonages.jsx";
export default function Sidebar(userid) {
  //userID filter op juiste personages
  const [personages, setPersonages] = useState(PERSONAGE_DATA);
  return (
    <div>
      {personages.map((p) => (
        <div key={p.id}>
          <MiniPersonages  foto={p.foto} voornaam={p.voornaam} achternaam={p.achternaam} />
        </div>
      ))

      }
    </div>
  );
}