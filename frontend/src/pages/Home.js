import React, { useContext, useEffect, useState } from 'react';
import { ApiContext } from '../App';

export default function Home() {
  const { api, navigate } = useContext(ApiContext);
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    fetch(`${api}/posts`).then(r=>r.json()).then(setPosts).catch(console.error);
  }, []);
  return (
    <div className="container">
      <h2>Latest Posts</h2>
      {posts.length===0 ? <p>No posts yet.</p> : posts.map(p=>(
        <article key={p._id} className="post-card" onClick={()=>navigate({ name:'post', id: p._id })}>
          <h3>{p.title}</h3>
          <p className="meta">By {p.author?.name} — {new Date(p.createdAt).toLocaleString()}</p>
          <p>{p.body.slice(0,200)}{p.body.length>200?'...':''}</p>
        </article>
      ))}
    </div>
  );
}
