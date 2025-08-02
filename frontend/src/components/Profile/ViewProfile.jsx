import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ViewProfile() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    api.get('/users/profile')
      .then(res => setProfile(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      <p><b>Name:</b> {profile.name}</p>
      <p><b>Email:</b> {profile.email}</p>
      <p><b>Role:</b> {profile.role}</p>
      <img src={`http://localhost:5000/uploads/${profile.profileImage}`} alt="Profile" width="100" />
    </div>
  );
}
