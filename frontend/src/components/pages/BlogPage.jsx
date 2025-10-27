import { PERSONAGE_DATA, USER_DATA } from '../../api/mock_folder.js';
import {useState, useMemo} from 'react';
import Foto from "../Foto.jsx";
import Sidebar from '../SideBar.jsx';
import useSWR from 'swr';
import { getAll, getById } from '../../api/index.js';

export default function BodySite() {

  const {
    data: personages = [],
    isloading,
    error
  } = useSWR('personages', getAll); 
  //const p = PERSONAGE_DATA.find((p) => p.id == 1);
  const u = USER_DATA.find((u) => u.id == 1);

  const filteredPersonages = useMemo(
    () =>
      personages.filter((p) => {
        return p.id == 1; 
      }),
    [personages]);
  // tijdelijk 1 specifieke personage/user meegeven

  return (
    <main  className='grid grid-cols-2'>
      <section>
        <h1 >Dit is de blog van {filteredPersonages.firstName} {filteredPersonages.lastName} </h1>
        <div className="grid grid-cols-2">
          <Foto fotolocatie={filteredPersonages.foto} />
          <BioPersonage bio={filteredPersonages.bio} />
          {u.gebruikersnaam}
          <PostsList personageID={filteredPersonages.id} />

        </div>
      </section>
      <aside>
        <Sidebar userid = {u.id}/>
      </aside>

    </main>
  );
}