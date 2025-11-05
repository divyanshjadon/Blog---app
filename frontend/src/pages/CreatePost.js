import React, { useContext, useState } from 'react';
import { ApiContext } from '../App';

export default function CreatePost() {
  const { api, user, navigate } = useContext(ApiContext);
  const [title, setTitle] = useState(''); const [body, setBody] = useState(''); const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    const token = localStorage.getItem('token');
    if (!token) return setErr('Login required');
    try {
      const res = await fetch(`${api}/posts`, {
        method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token}, body: JSON.stringify({ title, body })
      });
      if (!res.ok) { const d = await res.json(); return setErr(d.error || 'Failed'); }
      navigate({ name: 'home' });
    } catch (err) { setErr('Failed to create'); }
  };

  return (
    <div className="container">
      <h2>New Post</h2>
      <form onSubmit={submit}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
        <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your post..." rows={10} />
        <button type="submit">Publish</button>
        {err && <p className="error">{err}</p>}
      </form>
    </div>
  );
}
