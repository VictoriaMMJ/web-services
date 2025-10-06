import Foto from "./Foto.jsx";
export default function MiniPersonages({foto, voornaam, achternaam}){
  return(
    <div className=" grid grid-cols-2">
      <Foto fotoLocatie={foto}/>
      {voornaam} {achternaam}
    </div>
  );
}