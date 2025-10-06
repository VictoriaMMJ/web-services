import Foto from "./Foto.jsx";
import PostsList from "./PostsList.jsx";
import BioPersonage from "./BioPersonage.jsx";
import AboutGebruiker from "./AboutGebruiker.jsx";

export default function Blog(p) {
  return (
    <div >
      <h1 >Dit is de blog van {p.personage.voornaam} {p.personage.naam} </h1>
      <div className="grid grid-cols-2">
        <Foto fotolocatie={p.personage.foto} />
        <BioPersonage bio={p.personage.bio} />
        <AboutGebruiker username={p.user.gebruikersnaam} />
        <PostsList personageID={p.personage.id} />

      </div>

    </div>
  );
}
//
//  />    
