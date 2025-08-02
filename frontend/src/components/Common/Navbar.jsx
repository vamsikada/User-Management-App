import React, { useContext } from 'react';  // Import useContext
import { Link } from 'react-router-dom';    // Import Link for routing
import { AuthContext } from '../../context/AuthContext';  // Correct the path to AuthContext
import './Navbar.css';  // Import CSS file

const Navbar = () => {
  const { user } = useContext(AuthContext);  // Get user data from context

  return (
    <nav className="navbar">
      <div className="navbar-links">
        <Link to="/" className="navbar-link">Home</Link>
        
        {!user ? (
          <>
            <Link to="/login" className="navbar-link">Login</Link>
            <Link to="/register" className="navbar-link">Register</Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="navbar-link">Profile</Link>
            <img 
              src={user.profileImage ? `/uploads/${user.profileImage}` : '/path/to/default-image.jpg'} 
              alt="Profile"
              className="profile-photo"
            />
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
