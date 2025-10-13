import { useState } from "react";
import { POSTS_DATA } from "../../api/mock_folder.js";
import Post from "../Post.jsx";

export default function PostsList({personageID}) {
  // personageID gaat gebruikt worden om posts te filteren op personage (Enkel posts van personage a)
  const [posts, setPosts] = useState(POSTS_DATA);
  return (
    <div className="p-3 outline outline-black/5">
      {posts.map((p) => (
        <div className="col" key={p.id}>
          <Post id={p.id} datum={p.datum} inhoud={p.inhoud} locatieID={p.locatieID}
          />
        </div>
      ))}
    </div>
  );
  //Note: Heeft een filter nodig om soort = reactie eruit te doen 
  // (Alternatief: soort eruit halen, en vervangen door een null check)
}