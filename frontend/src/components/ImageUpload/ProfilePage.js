import React from 'react';

const Navbar = ({ user }) => {
  return (
    <nav>
      {/* Display the profile picture if available, else show a default image */}
      <img 
        src={user.profileImage ? `/uploads/${user.profileImage}` : '/path/to/default-image.jpg'} 
        alt="User Profile" 
        className="profile-image" 
      />
      {/* Other navbar content */}
    </nav>
  );
};

export default Navbar;
