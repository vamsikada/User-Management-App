import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
  // Make sure you import the correct CSS file
import Navbar from './../Common/Navbar';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Add your login logic here (e.g., API request)
      // On successful login, you can navigate to the dashboard or profile page
      navigate('/profile'); // Example of redirect after login
    } catch (err) {
      setError('Failed to log in. Please try again.');
    }
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>

        {error && <p className="error">{error}</p>}

        {/* Forgot Password Button */}
        <button type="button" onClick={() => navigate('/forgot-password')}>
          Forgot Password?
        </button>
      </form>
    </div>
  );
};

export default Login;
