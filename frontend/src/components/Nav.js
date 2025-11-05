import React from 'react';

export default function Nav({ user, setUser, navigate }) {
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate({ name: 'home' });
  };

  return (
    <nav className="nav">
      <div className="brand" onClick={() => navigate({ name: 'home' })}>MyBlog</div>
      <div className="links">
        {user ? (
          <>
            <button onClick={() => navigate({ name: 'create' })}>New Post</button>
            <span className="user">Hi, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={() => navigate({ name: 'login' })}>Login</button>
            <button onClick={() => navigate({ name: 'signup' })}>Signup</button>
          </>
        )}
      </div>
    </nav>
  );
}
