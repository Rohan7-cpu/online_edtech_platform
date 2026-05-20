import { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/user/profile",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setUser(res.data);
    };

    fetch();
  }, []);

  if (!user) return <p className="loading">Loading...</p>;

  return (
    <div className="profile-page">

      <h2 className="profile-title">My Profile</h2>

      <div className="profile-card">

        <div className="profile-avatar">
          {user.name.charAt(0)}
        </div>

        <div className="profile-info">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>

      </div>

    </div>
  );
}