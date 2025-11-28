import Post from "./Post.jsx";
import { useMemo, useState } from "react";
import useSWR from 'swr';
import { getAll, deleteById } from "../../api";
import AsyncData from "../AsyncData.jsx";

import useSWRMutation from 'swr/mutation';

// NOTE TO SELF: GEBRUIK USE LOCATION OM PARENT LINK OP TE VRAGEN (KAN DIT?)
// SPlITS TUSSEN DEFAULT EN VERHAAL WEERGAVE

// ALTERNATIEF VERLOOP
// 2DE VARIANT POSTLISTS MAKEN VOOR VERHAAL
// (SPLITS CODE OP??)

export default function PostList(personageId) {

  const [post, setPosts] = useState('');

  const handleDeletePosts = (id) => {
    setPosts((posts) => posts.filter((p) => p.id !== id));
  };

  const {
    data: posts = [],
    isLoading,
    error,
  } = useSWR('posts', getAll);

  const { trigger: deletePost, error: deleteError } = useSWRMutation(
    'posts', deleteById,
  );

  const getReacties = (id) => {
    return posts
      .filter((p) => p.postId === id)
      .sort((a, b) => a.datum.localeCompare(b.datum));
  };
  console.log(posts);

  const filteredPosts = useMemo(
    () =>
      posts.filter((p) => {
        return p.personage.id == 1 && !p.isReactie;
      }),
    [personageId, posts],
  );
  //PostList blog => filter op personage id
  //PostList Verhaal => filter op Verhaal id

  //aparte filter functie eerst doen? afhankelijk of isVerhaal waar is?
  //USENAVIGATE!!! (einde hoofdstuk 3)

  // test: gaat dit werken bij geneste responses?

  //layout gaat personage meegeven. trust
  return (
    <>
      <h1 className="text-4xl mb-4">Posts</h1>
      {filteredPosts.sort((a, b) => a.datum.localeCompare(b.datum)).map((post) => ( //sorteer chronologisch
        <AsyncData loading={isLoading} error={error}>  {/** kan zijn dit herschrijven voor geneste response */}
          <div className="mb-6">
            <Post key={post.id} {...post} onDelete={deletePost} />
            <div className="ml-6 mt-2 border-l pl-4">
              {getReacties(post.id).map((reactie) => (
                <Post key={reactie.id} {...reactie} onDelete={deletePost} />
              ))}
            </div>
          </div>
        </AsyncData>

      ))}
    </>
  );
}