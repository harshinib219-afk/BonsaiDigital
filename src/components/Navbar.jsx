import React, { useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, UserCircle } from 'lucide-react';
import './Navbar.css';
import logo from '../assets/Bonsailogo.png';
import { useAuth } from '../context/AuthContext';
import ProfileDropdown from './ProfileDropdown';
import NotificationDropdown from './NotificationDropdown';
import { useGarden } from '../context/GardenContext';

function Navbar() {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();
  const { myPlants } = useGarden();

  // Plants that need watering
  const plantsNeedingWater = myPlants.filter((plant) => {
    if (!plant.lastWatered) return true;
    const lastWatered = new Date(plant.lastWatered);
    const diffDays = Math.floor((new Date() - lastWatered) / (1000 * 60 * 60 * 24));
    return diffDays >= 2;
  });

  const handleLogoclick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowProfile(false);
    setShowNotifications(false);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
    setShowNotifications(false); // Close notification if open
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    setShowProfile(false); // Close profile if open
  };

  return (
    <nav className='navbar'>
      <div className='navbar-container'>
        {/* Logo */}
        <Link to='/' onClick={handleLogoclick} className='logo'>
          <img src={logo} alt="Bonsai-digital-logo" className='logo-image' />
          <span className='logo-text'>BONSAI DIGITAL</span>
        </Link>

        {/* Navigation Links */}
        <div className='nav-links'>
          <NavLink to='/' className={({ isActive }) => isActive ? 'active-link' : ""}>Home</NavLink>
          <NavLink to='/my-garden' className={({ isActive }) => isActive ? 'active-link' : ""}>My Garden</NavLink>
          <NavLink to='/guide' className={({ isActive }) => isActive ? 'active-link' : ""}>Guide</NavLink>
        </div>

        {/* Icons + Buttons */}
        <div className='nav-actions'>
          {/* Bell Icon */}
          <button className='icon-btn' onClick={toggleNotifications}>
            <Bell size={28} />
            {plantsNeedingWater.length > 0 && (
              <span className='notification-badge'>
                {plantsNeedingWater.length}
              </span>
            )}
          </button>

          {/* User Icon */}
          <button className='icon-btn' onClick={toggleProfile}>
            <UserCircle size={28} />
          </button>

          {/* Login / Logout Button */}
          {isLoggedIn ? (
            <button className='login-btn logout-btn' onClick={handleLogout}>
              LOGOUT
            </button>
          ) : (
            <button className='login-btn' onClick={() => navigate('/login')}>
              LOGIN
            </button>
          )}

          {/* Dropdowns - THIS WAS MISSING */}
          {showProfile && (
            <ProfileDropdown onClose={() => setShowProfile(false)} />
          )}

          {showNotifications && (
            <NotificationDropdown onClose={() => setShowNotifications(false)} />
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;