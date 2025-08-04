    // src/components/RecentActivity.js
    import React from 'react';
    import './RecentActivity.css';
    import { FaCheckCircle, FaTimesCircle, FaUser, FaCreditCard } from 'react-icons/fa';

    const logs = [
    {
        type: 'User Signup',
        icon: <FaUser />,
        message: 'New user Shivam Kumar signed up.',
        time: '2 minutes ago',
        color: '#2196f3'
    },
    {
        type: 'CIBIL Check',
        icon: <FaCreditCard />,
        message: 'CIBIL report pulled for Ramesh Singh.',
        time: '10 minutes ago',
        color: '#9c27b0'
    },
    {
        type: 'Loan Rejected',
        icon: <FaTimesCircle />,
        message: 'Loan application for Mohit declined.',
        time: '30 minutes ago',
        color: '#f44336'
    },
    {
        type: 'Loan Approved',
        icon: <FaCheckCircle />,
        message: 'Loan approved for Priya Sharma.',
        time: '1 hour ago',
        color: '#4caf50'
    }
    ];

    const RecentActivity = () => {
    return (
        <div className="activity-container">
        <h2>Recent Activity</h2>
        <ul className="activity-list">
            {logs.map((log, idx) => (
            <li key={idx} className="activity-item">
                <div className="activity-icon" style={{ backgroundColor: log.color }}>
                {log.icon}
                </div>
                <div className="activity-details">
                <p className="activity-message">{log.message}</p>
                <span className="activity-time">{log.time}</span>
                </div>
            </li>
            ))}
        </ul>
        </div>
    );
    };

    export default RecentActivity;
