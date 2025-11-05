import React, { useContext, useState } from 'react';
import { ApiContext } from '../App';

export default function Signup() {
  const { api, setUser, navigate } = useContext(ApiContext);
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await fetch(`${api}/auth/register`, {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok) return setErr(data.error || 'Signup failed');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      navigate({ name: 'home' });
    } catch (err) { setErr('Signup failed'); }
  };

  return (
    <div className="auth container">
      <h2>Signup</h2>
      <form onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <button type="submit">Signup</button>
        {err && <p className="error">{err}</p>}
      </form>
    </div>
  );
}
