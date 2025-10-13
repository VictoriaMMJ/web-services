export default function Post({inhoud} ){
//onCLick -> Open post met reacties
  return(
    <a className="p-3 outline outline-black/5">
      {inhoud}
    </a>
  );
}