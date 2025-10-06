export default function Post({inhoud} ){
//onCLick -> Open post met reacties
  return(
    <button className="p-3 outline outline-black/5">
      {inhoud}
    </button>
  );
}