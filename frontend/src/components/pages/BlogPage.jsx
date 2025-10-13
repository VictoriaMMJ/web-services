import { PERSONAGE_DATA, USER_DATA } from '../../api/mock_folder.js';
import Foto from "../Foto.jsx";
import PostsList from "./PostsList.jsx";
import BioPersonage from "../Personage/BioPersonage";
import Sidebar from '../SideBar.jsx';

export default function BodySite() {

  const p = PERSONAGE_DATA.find((p) => p.id == 1);
  const u = USER_DATA.find((u) => u.id == 1);

  // tijdelijk 1 specifieke personage/user meegeven

  return (
    <main  className='grid grid-cols-2'>
      <section>
        <h1 >Dit is de blog van {p.voornaam} {p.naam} </h1>
        <div className="grid grid-cols-2">
          <Foto fotolocatie={p.foto} />
          <BioPersonage bio={p.bio} />
          {u.gebruikersnaam}
          <PostsList personageID={p.id} />

        </div>
      </section>
      <aside>
        <Sidebar/>
      </aside>

    </main>
  );
}