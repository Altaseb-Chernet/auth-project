import { useState } from "react";
import API from "../api";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await API.get("/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Error loading profile");
    }
  };

  return (
    <div className="card">
      <h2>Profile</h2>
      <button onClick={loadProfile}>Load Profile</button>
      {profile && (
        <pre>{JSON.stringify(profile, null, 2)}</pre>
      )}
      {error && <p style={{color:"red"}}>{error}</p>}
    </div>
  );
}
