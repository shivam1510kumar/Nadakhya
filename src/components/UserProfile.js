    // src/components/UserProfile.js
    import React from 'react';
    import { FaUserCircle } from 'react-icons/fa';
    import './UserProfile.css';

    const UserProfile = () => {
    return (
        <div className="user-profile">
        <FaUserCircle className="profile-icon" />
        <div className="profile-info">
            <p className="username">Shivam Kumar</p>
            <p className="email">shivam@example.com</p>
        </div>
        </div>
    );
    };

    export default UserProfile;
