    // src/components/Notifications.js
    import React, { useState } from 'react';
    import './Notifications.css';
    import { FaBell, FaTrash } from 'react-icons/fa';

    const initialNotifications = [
    { id: 1, message: "Your CIBIL report is ready.", read: false },
    { id: 2, message: "New login from device: Chrome on Windows.", read: false },
    { id: 3, message: "Your password was changed successfully.", read: true },
    { id: 4, message: "Reminder: Loan EMI due in 3 days.", read: false },
    { id: 5, message: "Your profile was updated.", read: true },
    ];

    const Notifications = () => {
    const [notifications, setNotifications] = useState(initialNotifications);

    const markAllRead = () => {
        setNotifications(prev =>
        prev.map(n => ({ ...n, read: true }))
        );
    };

    const clearAll = () => {
        if (window.confirm("Clear all notifications?")) {
        setNotifications([]);
        }
    };

    const deleteOne = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="notifications-container">
        <div className="notifications-header">
            <h2>🔔 Notifications</h2>
            <div className="actions">
            <button onClick={markAllRead}>Mark All Read</button>
            <button onClick={clearAll}>Clear All</button>
            </div>
        </div>

        {notifications.length === 0 ? (
            <p className="empty-text">🎉 You're all caught up!</p>
        ) : (
            <div className="notification-list">
            {notifications.map(notif => (
                <div
                key={notif.id}
                className={`notification-card ${notif.read ? '' : 'unread'}`}
                >
                <div className="notification-message">
                    <FaBell />
                    <span>{notif.message}</span>
                </div>
                <div className="notification-actions">
                    <button onClick={() => deleteOne(notif.id)}><FaTrash /></button>
                </div>
                </div>
            ))}
            </div>
        )}
        </div>
    );
    };

    export default Notifications;
