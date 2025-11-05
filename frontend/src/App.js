import React, { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CreatePost from './pages/CreatePost';
import PostView from './pages/PostView';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const ApiContext = React.createContext({ api: API });

function App() {
  const [route, setRoute] = useState({ name: 'home' , id: null });
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    const handler = (e) => {
      if (e.detail && e.detail.route) setRoute(e.detail.route);
    };
    window.addEventListener('navigate', handler);
    return () => window.removeEventListener('navigate', handler);
  }, []);

  const navigate = (r) => window.dispatchEvent(new CustomEvent('navigate', { detail: { route: r } }));

  return (
    <ApiContext.Provider value={{ api: API, user, setUser, navigate }}>
      <div className="app">
        <Nav user={user} setUser={setUser} navigate={navigate} />
        <main>
          {route.name === 'home' && <Home />}
          {route.name === 'login' && <Login />}
          {route.name === 'signup' && <Signup />}
          {route.name === 'create' && <CreatePost />}
          {route.name === 'post' && <PostView id={route.id} />}
        </main>
      </div>
    </ApiContext.Provider>
  );
}

export default App;
