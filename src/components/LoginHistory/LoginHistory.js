    import React, { useEffect, useState } from 'react';
    import { collection, getDocs, query, where } from 'firebase/firestore';
    import { db } from '../../firebase';
    import './LoginHistory.css';

    const LoginHistory = () => {
    const [loginData, setLoginData] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('loggedUser'));

    useEffect(() => {
        const fetchLoginHistory = async () => {
        if (!user) return;
        try {
            const q = query(
            collection(db, 'loginRecords'),
            where('uid', '==', user.uid)
            );
            const snapshot = await getDocs(q);
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setLoginData(data.reverse()); // latest first
        } catch (error) {
            console.error('Error fetching login records:', error);
        }
        setLoading(false);
        };

        fetchLoginHistory();
    }, [user]);

    return (
        <div className="login-history-container">
        <h2>Login History</h2>
        {loading ? (
            <p>Loading...</p>
        ) : loginData.length === 0 ? (
            <p>No login records found.</p>
        ) : (
            <table className="login-history-table">
            <thead>
                <tr>
                <th>#</th>
                <th>Date & Time</th>
                <th>Device Info</th>
                <th>IP (optional)</th>
                </tr>
            </thead>
            <tbody>
                {loginData.map((entry, index) => (
                <tr key={entry.id}>
                    <td>{index + 1}</td>
                    <td>{new Date(entry.timestamp?.toDate()).toLocaleString()}</td>
                    <td>{entry.deviceInfo || 'N/A'}</td>
                    <td>{entry.ip || 'N/A'}</td>
                </tr>
                ))}
            </tbody>
            </table>
        )}
        </div>
    );
    };

    export default LoginHistory;
