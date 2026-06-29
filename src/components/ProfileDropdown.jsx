import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useGarden } from '../context/GardenContext';
import { Link } from 'react-router-dom';

function ProfileDropdown({ onClose }) {
  const { isLoggedIn, user, logout } = useAuth();
  const { myPlants } = useGarden();

  const handleLogout = () => {
    logout();
    onClose();
  };

  // If user is NOT logged in
  if (!isLoggedIn) {
    return (
      <div className="profile-dropdown">
        <div className="profile-header">
          <h4>Please Login</h4>
        </div>
        <p style={{ margin: '15px 0', color: '#555' }}>
          You need to login to access your profile and garden.
        </p>
        <Link to="/login" className="dropdown-link" onClick={onClose}>
          Go to Login
        </Link>
      </div>
    );
  }

  // If user IS logged in
  return (
    <div className="profile-dropdown">
      <div className="profile-header">
        <h4>Welcome, {user?.name || 'User'} 👋</h4>
      </div>

      <div className="profile-info">
        <p><strong>Plants in Garden:</strong> {myPlants.length}</p>
      </div>

      <div className="profile-actions">
        <Link to="/my-garden" className="dropdown-link" onClick={onClose}>
          View My Garden
        </Link>
        
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default ProfileDropdown;