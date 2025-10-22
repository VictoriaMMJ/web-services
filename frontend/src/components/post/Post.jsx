export default function Post({ id, inhoud, datum, locatieID, personage, reactieOpPostId, onDelete }) {

  const handeDelete = () => {
    onDelete(id);
  };
  const handleClick = () => {
    console.log("nog niets geimplement");
  };

  return (
    <div className="">
      <div>
        {personage.firstName} {personage.lastName} heeft
        {reactieOpPostId ? ' gereageerd' : ' gecommented'}:
      </div>
      <div>
        {inhoud}
      </div>
      Op {datum}
      <button onClick={handleClick}> Reageer op Comment</button>
      <button onClick={handeDelete}>Verwijder Post</button>
    </div>
  );
}