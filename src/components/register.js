    // src/components/Register.js
    import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Login.css';

    const Register = ({ goToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleRegister = (e) => {
        e.preventDefault();

        const existing = JSON.parse(localStorage.getItem('registeredUser'));
        if (existing && existing.email === email) {
        setError('User already registered with this email.');
        setSuccess('');
        return;
        }

        const newUser = { name, email, password };
        localStorage.setItem('registeredUser', JSON.stringify(newUser));
        setSuccess('Registration successful! Please login.');
        setError('');
    };

    return (
        <div className="login-container">
        <form className="login-form" onSubmit={handleRegister}>
            <h2>Create Account</h2>
            <p>Register below to continue</p>

            {error && <div className="error-msg">{error}</div>}
            {success && <div className="success-msg">{success}</div>}

            <label>Name</label>
            <input
            type="text"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />

            <label>Email</label>
            <input
            type="email"
            required
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <div className="password-field">
            <input
                type={showPass ? 'text' : 'password'}
                required
                placeholder="Create Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <span onClick={() => setShowPass(!showPass)}>
                {showPass ? <FaEyeSlash /> : <FaEye />}
            </span>
            </div>

            <button type="submit">Register</button>

            <div className="login-links">
            <span onClick={goToLogin}>Already have an account? Login</span>
            </div>
        </form>
        </div>
    );
    };

    export default Register;
