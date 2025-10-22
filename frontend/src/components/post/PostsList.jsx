import Post from "./Post.jsx";
import { POSTS_DATA } from "../../api/mock_folder.js";
import { useState } from "react";


// NOTE TO SELF: GEBRUIK USE LOCATION OM PARENT LINK OP TE VRAGEN (KAN DIT?)
// SPlITS TUSSEN DEFAULT EN VERHAAL WEERGAVE

// ALTERNATIEF VERLOOP
// 2DE VARIANT POSTLISTS MAKEN VOOR VERHAAL
// (SPLITS CODE OP??)
export default function PostList(personage) {
  const [posts, setPosts] = useState(POSTS_DATA);
  const handleDeletePosts = (id) => {
    setPosts((posts) => posts.filter((p) => p.id !== id));
  };

  const getReacties = (id) => {
    return posts
      .filter((p) => p.reactieOpPostId === id)
      .sort((a, b) => a.datum.localeCompare(b.datum));
  };

  //PostList blog => filter op personage id
  //PostList Verhaal => filter op Verhaal id

  //aparte filter functie eerst doen? afhankelijk of isVerhaal waar is?
  //USENAVIGATE!!! (einde hoofdstuk 3)
  return (
    <>
      <h1 className="text-4xl mb-4">Posts</h1>
      {posts.filter(((p) => {
        return p.personage.id == 1 && p.reactieOpPostId == null; // nu vaste waarde personageID
      })).sort((a, b) => a.datum.localeCompare(b.datum)).map((post) => ( //sorteer chronologisch
        <div key={post.id} className="mb-6">
          <Post {...post} onDelete={handleDeletePosts} />
          <div className="ml-6 mt-2 border-l pl-4">
            {getReacties(post.id).map((reactie) => (
              <Post key={reactie.id} {...reactie} onDelete={handleDeletePosts} />
            ))}
          </div>
        </div>

      ))}
    </>
  );
}