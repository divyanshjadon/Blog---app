import React, { useContext, useEffect, useState } from 'react';
import { ApiContext } from '../App';

export default function PostView({ id }) {
  const { api, user } = useContext(ApiContext);
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  useEffect(() => {
    if (!id) return;
    fetch(`${api}/posts/${id}`).then(r=>r.json()).then(setPost).catch(console.error);
    fetch(`${api}/comments/post/${id}`).then(r=>r.json()).then(setComments).catch(console.error);
  }, [id]);

  const addComment = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Login required');
    const res = await fetch(`${api}/comments`, {
      method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},
      body: JSON.stringify({ postId: id, content })
    });
    if (res.ok) {
      const c = await res.json();
      setComments(prev=>[...prev, c]);
      setContent('');
    } else {
      const d = await res.json(); alert(d.error || 'Failed');
    }
  };

  if (!post) return <p>Loading...</p>;
  return (
    <div className="container">
      <article>
        <h2>{post.title}</h2>
        <p className="meta">By {post.author?.name} — {new Date(post.createdAt).toLocaleString()}</p>
        <div className="post-body">{post.body}</div>
      </article>

      <section className="comments">
        <h3>Comments</h3>
        {comments.map(c=>(
          <div key={c._id} className="comment">
            <strong>{c.author?.name}</strong> <small>{new Date(c.createdAt).toLocaleString()}</small>
            <p>{c.content}</p>
          </div>
        ))}
        <div className="add-comment">
          <textarea value={content} onChange={e=>setContent(e.target.value)} rows={3} />
          <button onClick={addComment}>Add Comment</button>
        </div>
      </section>
    </div>
  );
}
