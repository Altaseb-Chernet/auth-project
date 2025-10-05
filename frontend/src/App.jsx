import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import './index.css';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('authToken') || null);
  const [showRegister, setShowRegister] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setToken(null);
  };

  return (
    <div className="auth-container">
      <h1>🔐 Simple Auth Demo</h1>

      {!token ? (
        <div className={`card-flip ${showRegister ? 'flipped' : ''}`}>
          <div className="flip-inner">
            {/* Front - Login */}
            <div className="flip-front">
              <Login onLogin={(t) => setToken(t)} />
              <p>
                Don’t have an account?{' '}
                <button className="link-btn" onClick={() => setShowRegister(true)}>Register</button>
              </p>
            </div>

            {/* Back - Register */}
            <div className="flip-back">
              <Register />
              <p>
                Already have an account?{' '}
                <button className="link-btn" onClick={() => setShowRegister(false)}>Login</button>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <Profile onLogout={handleLogout} />
      )}
    </div>
  );
}
