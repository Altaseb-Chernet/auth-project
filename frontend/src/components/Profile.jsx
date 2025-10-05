import { useState, useEffect } from 'react';
import API from '../api';

export default function Profile({ onLogout }) {
  const [profile, setProfile] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const res = await API.get('/profile', { headers: { Authorization: `Bearer ${token}` } });
        setProfile(res.data);
      } catch (err) {
        setMsg(err.response?.data?.message || 'Error loading profile');
      }
    };
    loadProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setProfile(null);
    if (onLogout) onLogout();
  };

  return (
    <div className="profile-card">
      <h2>Welcome 👋</h2>
      {profile ? (
        <>
          <p><strong>Username:</strong> {profile.username}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Joined:</strong> {new Date(profile.createdAt).toLocaleString()}</p>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </>
      ) : (
        <p>{msg || 'Loading profile...'}</p>
      )}
    </div>
  );
}
