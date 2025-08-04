    import { getAuth } from 'firebase/auth';
    import { doc, getDoc, getFirestore } from 'firebase/firestore';
    import { useEffect, useState } from 'react';
    import './PinPage.css';

    function PinPage({ onVerify, onLogout }) {
    const [pin, setPin] = useState('');
    const [showPin, setShowPin] = useState(false);
    const [storedPin, setStoredPin] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserPin = async () => {
        try {
            const auth = getAuth();
            const user = auth.currentUser;

            if (!user) {
            alert('⚠️ User not found. Please login again.');
            onLogout();
            return;
            }

            const db = getFirestore();
            const userRef = doc(db, 'users', user.uid);
            const docSnap = await getDoc(userRef);

            if (!docSnap.exists()) {
            alert('⚠️ User data not found in Firestore.');
            onLogout();
            return;
            }

            const userData = docSnap.data();
            if (!userData.pin) {
            alert('⚠️ PIN not found. Please set your PIN.');
            onLogout();
            return;
            }

            setStoredPin(userData.pin);
        } catch (error) {
            console.error('❌ Error fetching PIN:', error);
            alert('❌ Failed to fetch PIN from Firestore.');
            onLogout();
        } finally {
            setLoading(false);
        }
        };

        fetchUserPin();
    }, [onLogout]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!/^\d{4}$/.test(pin)) {
        alert('❌ PIN must be exactly 4 digits');
        return;
        }

        if (pin === storedPin) {
        alert('✅ PIN Verified!');
        onVerify();
        } else {
        alert('❌ Incorrect PIN');
        }
    };

    if (loading) {
        return (
        <div className="pinpage-container">
            <div className="pin-box">
            <p>🔄 Loading...</p>
            </div>
        </div>
        );
    }

    return (
        <div className="pinpage-container">
        <div className="pin-left">
            <div className="pin-box">
            <h2>Enter 4-digit Security PIN</h2>
            <form onSubmit={handleSubmit}>
                <div className="password-wrapper">
                <input
                    type={showPin ? 'text' : 'password'}
                    placeholder="Enter PIN"
                    maxLength="4"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                    required
                />
                <span
                    onClick={() => setShowPin(!showPin)}
                    className="eye-toggle"
                >
                    {showPin ? '👁️' : '🙈'}
                </span>
                </div>
                <button type="submit">Verify</button>
            </form>
            <button className="back-btn" onClick={onLogout}>
                ⬅ Logout
            </button>
            </div>
        </div>

        <div className="pin-right">
            <lottie-player
            src="https://assets7.lottiefiles.com/packages/lf20_tno6cg2w.json"
            background="transparent"
            speed="1"
            loop
            autoplay
            ></lottie-player>
        </div>
        </div>
    );
    }

    export default PinPage;
