// src/pages/AdminDashboard.jsx
import React from 'react';
import { useAuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useAuthContext();

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" />;  // Redirect to home if user is not an admin
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Only accessible by admin users</p>
    </div>
  );
};

export default AdminDashboard;
