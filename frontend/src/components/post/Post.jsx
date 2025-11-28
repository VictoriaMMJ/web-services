export default function Post({ id, inhoud, datum, locatieID, personage, reactieOpPostId, onDelete }) {

  const handeDelete = () => {
    onDelete(id);
  };
  const handleClick = () => {
    console.log("nog niets geimplement");
  };

  return (
    <div>
      <div>
        {personage.firstName} {personage.lastName} heeft
        {reactieOpPostId ? ' gereageerd' : ' gecommented'}:
      </div>
      <div className="">
        {inhoud}
      </div>
      <div className="grid-cols-2 p-1">
        Op {datum}
        <div>
          <button className='pr-1'onClick={handleClick}> Reageer op Comment</button> 
          <button className='pr-1' onClick={handeDelete}> Bewerk Post</button> {/** <- Conditional statement: is user personages = personage id post? toon button */}
          <button onClick={handeDelete}> Verwijder Post</button>
        </div>
      </div>

    </div>
  );
}