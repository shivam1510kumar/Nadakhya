    // src/components/ForgotPassword.js
    import { useState } from 'react';
import './Login.css';

    const ForgotPassword = ({ goToLogin }) => {
    const [email, setEmail] = useState('');
    const [newPass, setNewPass] = useState('');
    const [showReset, setShowReset] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleCheckEmail = (e) => {
        e.preventDefault();
        const storedUser = JSON.parse(localStorage.getItem('registeredUser'));

        if (storedUser?.email === email) {
        setShowReset(true);
        setError('');
        } else {
        setError('No user found with this email.');
        setShowReset(false);
        }
    };

    const handleResetPassword = (e) => {
        e.preventDefault();
        const storedUser = JSON.parse(localStorage.getItem('registeredUser'));

        if (storedUser?.email === email) {
        storedUser.password = newPass;
        localStorage.setItem('registeredUser', JSON.stringify(storedUser));
        setMessage('Password reset successfully. Please login.');
        setError('');
        }
    };

    return (
        <div className="login-container">
        <form className="login-form" onSubmit={showReset ? handleResetPassword : handleCheckEmail}>
            <h2>Forgot Password</h2>
            <p>Reset your password securely</p>

            {error && <div className="error-msg">{error}</div>}
            {message && <div className="success-msg">{message}</div>}

            <label>Email</label>
            <input
            type="email"
            required
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            {showReset && (
            <>
                <label>New Password</label>
                <input
                type="password"
                required
                placeholder="Enter new password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                />
            </>
            )}

            <button type="submit">{showReset ? 'Reset Password' : 'Next'}</button>

            <div className="login-links">
            <span onClick={goToLogin}>Back to Login</span>
            </div>
        </form>
        </div>
    );
    };

    export default ForgotPassword;
