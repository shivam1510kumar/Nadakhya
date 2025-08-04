    import { useState } from 'react';
import { FaBell, FaChartBar, FaHome, FaSignOutAlt, FaUser, FaUserCheck } from 'react-icons/fa';
import './Sidebar.css';

    function Sidebar({ onLogout, onNavigate, profile }) {
    const [active, setActive] = useState('Dashboard');

    const handleNav = (section) => {
        setActive(section);
        onNavigate(section);
    };

    return (
        <div className="sidebar">
        {/* 👤 Profile Section */}
        <div className="profile-section">
            <img
            src={profile?.photo || 'https://i.imgur.com/jQj1I8t.png'}
            alt="User"
            className="profile-pic"
            />
            <div className="profile-info">
            <h4>{profile?.name || 'Your Name'}</h4>
            <p>{profile?.email || 'user@example.com'}</p>
            </div>
        </div>

        {/* 📋 Nav Links */}
        <ul className="nav-links">
            <li className={active === 'Dashboard' ? 'active' : ''} onClick={() => handleNav('Dashboard')}>
            <FaHome /> <span>Dashboard</span>
            </li>
            <li className={active === 'Reports' ? 'active' : ''} onClick={() => handleNav('Reports')}>
            <FaChartBar /> <span>Reports</span>
            </li>
            <li className={active === 'CIBIL' ? 'active' : ''} onClick={() => handleNav('CIBIL')}>
            <FaUserCheck /> <span>CIBIL Check</span>
            </li>
            <li className={active === 'Notifications' ? 'active' : ''} onClick={() => handleNav('Notifications')}>
            <FaBell /> <span>Notifications</span>
            </li>
            <li className={active === 'Profile' ? 'active' : ''} onClick={() => handleNav('Profile')}>
            <FaUser /> <span>Profile</span>
            </li>
            <li className={active === 'Log-in-History' ? 'active' : ''} onClick={() => handleNav('Log-in-History')}>
            <FaUser /> <span>Log-in-History</span>
            </li>
        </ul>

        {/* 🚪 Logout */}
        <div className="logout" onClick={onLogout}>
            <FaSignOutAlt /> <span>Logout</span>
        </div>
        </div>
    );
    }

    export default Sidebar;
