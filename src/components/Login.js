    import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signInWithPopup
} from 'firebase/auth';
import {
    doc,
    getDoc,
    serverTimestamp,
    setDoc
} from 'firebase/firestore';
import {
    getDownloadURL,
    ref,
    uploadBytes
} from 'firebase/storage';
import { useEffect, useState } from 'react';
import { auth, db, storage } from '../firebase';
import './Login.css';

    function Login() {
        const [mode, setMode] = useState('login'); // login | register | forgot

        // Common Fields
        const [email, setEmail] = useState('');
        const [password, setPassword] = useState('');

        // Registration Fields
        const [fullName, setFullName] = useState('');
        const [phone, setPhone] = useState('');
        const [address, setAddress] = useState('');
        const [pin, setPin] = useState('');
        const [idProof, setIdProof] = useState(null);
        const [profilePhoto, setProfilePhoto] = useState(null);

        // Captcha Fields
        const [captchaText, setCaptchaText] = useState('');
        const [userCaptchaInput, setUserCaptchaInput] = useState('');

        // Forgot Password
        const [otp, setOtp] = useState('');
        const [sentOtp, setSentOtp] = useState('');
        const [forgotMessage, setForgotMessage] = useState('');

        const generateCaptcha = () => {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            let captcha = '';
            for (let i = 0; i < 6; i++) {
                captcha += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            setCaptchaText(captcha);
        };

        useEffect(() => {
            generateCaptcha();
        }, []);

        const validateCaptcha = () => captchaText === userCaptchaInput;

        const handleLogin = async () => {
            if (!validateCaptcha()) {
                alert('❌ Incorrect CAPTCHA');
                generateCaptcha();
                return;
            }

            try {
                const result = await signInWithEmailAndPassword(auth, email, password);
                const user = result.user;
                const userRef = doc(db, 'users', user.uid);
                const docSnap = await getDoc(userRef);

                if (docSnap.exists()) {




                    const userData = docSnap.data();
                    if (!userData.pin) return alert('⚠️ PIN not found. Please set your PIN.');
                    localStorage.setItem('user', JSON.stringify({ ...userData, uid: user.uid }));
                    window.location.href = '/pin';
                } else {
                    alert('⚠️ User data not found in Firestore.');
                }
            } catch (err) {
                console.error('Login Error:', err);
                alert('❌ Login failed: ' + err.message);
            }
        };

        const handleRegister = async () => {
            if (!validateCaptcha()) {
                alert('❌ Incorrect CAPTCHA');
                generateCaptcha();
                return;
            }

            try {
                const result = await createUserWithEmailAndPassword(auth, email, password);
                const user = result.user;

                let idProofUrl = '';
                if (idProof) {
                    const idRef = ref(storage, `idProofs/${user.uid}-${idProof.name}`);
                    await uploadBytes(idRef, idProof);
                    idProofUrl = await getDownloadURL(idRef);
                }

                let profileUrl = '';
                if (profilePhoto) {
                    const profileRef = ref(storage, `profilePhotos/${user.uid}-${profilePhoto.name}`);
                    await uploadBytes(profileRef, profilePhoto);
                    profileUrl = await getDownloadURL(profileRef);
                }

                const userData = {
                    uid: user.uid,
                    email,
                    fullName,
                    phone,
                    address,
                    pin,
                    image: profileUrl,
                    idProof: idProofUrl,
                    createdAt: serverTimestamp(),
                };

                

                await setDoc(doc(db, 'users', user.uid), userData);
                localStorage.setItem('user', JSON.stringify({ ...userData, uid: user.uid }));
                alert('✅ Registration successful!');
                window.location.href = '/pin';
            } catch (err) {
                console.error('Registration Error:', err);
                alert('❌ Registration failed: ' + err.message);
            }
        };

        const handleGoogleSignIn = async () => {
            try {
                const provider = new GoogleAuthProvider();
                const result = await signInWithPopup(auth, provider);
                const user = result.user;

                const userRef = doc(db, 'users', user.uid);
                const docSnap = await getDoc(userRef);

                if (!docSnap.exists()) {
                    const userData = {
                        uid: user.uid,
                        email: user.email,
                        fullName: user.displayName || '',
                        phone: '',
                        address: '',
                        pin: '',
                        image: user.photoURL || '',
                        idProof: '',
                        createdAt: serverTimestamp(),
                    };
                    await setDoc(userRef, userData);
                }

                localStorage.setItem('user', JSON.stringify({ uid: user.uid, email: user.email }));
                window.location.href = '/pin';
            } catch (err) {
                console.error('Google Sign-In Error:', err);
                alert('❌ Google Sign-In failed: ' + err.message);
            }
        };

        const handleSendOtp = () => {
            if (!email) return setForgotMessage('Enter your registered email.');
            const generated = Math.floor(1000 + Math.random() * 9000).toString();
            setSentOtp(generated);
            setForgotMessage(`📩 OTP sent (simulated): ${generated}`);
        };

        const handleForgotSubmit = async () => {
            if (otp !== sentOtp) return setForgotMessage('❌ Incorrect OTP.');

            try {
                await sendPasswordResetEmail(auth, email);
                setForgotMessage('✅ Reset link sent to your email.');
            } catch (err) {
                console.error(err);
                setForgotMessage('❌ Failed to send reset email.');
            }
        };

        return (
            <div className="login-container">
                <div className="login-left">
                    <h2>
                        {mode === 'login' ? 'Login' :
                        mode === 'register' ? 'Register' :
                        'Forgot Password'}
                    </h2>

                    {mode !== 'forgot' && (
                        <>
                            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                        </>
                    )}

                    {mode === 'register' && (
                        <>
                            <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                            <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                            <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
                            <input type="text" placeholder="4-digit PIN" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value)} />
                            <label>ID Proof:
                                <input type="file" accept=".pdf,.jpg,.png" onChange={(e) => setIdProof(e.target.files[0])} />
                            </label>
                            <label>Profile Photo:
                                <input type="file" accept=".jpg,.jpeg,.png" onChange={(e) => setProfilePhoto(e.target.files[0])} />
                            </label>
                        </>
                    )}

                    {mode !== 'forgot' && (
                        <>
                            <div className="captcha-section">
                                <div className="captcha-box">
                                    <span>{captchaText}</span>
                                    <button type="button" onClick={generateCaptcha}>↻</button>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Enter CAPTCHA"
                                    value={userCaptchaInput}
                                    onChange={(e) => setUserCaptchaInput(e.target.value)}
                                />
                            </div>

                            <button onClick={mode === 'register' ? handleRegister : handleLogin}>
                                {mode === 'register' ? 'Register' : 'Login'}
                            </button>
                            <button onClick={handleGoogleSignIn}>Sign in with Google</button>
                            <p className="toggle-link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                                {mode === 'login' ? 'New user? Register here' : 'Already have an account? Login'}
                            </p>
                            <p className="toggle-link" onClick={() => setMode('forgot')}>
                                Forgot Password?
                            </p>
                        </>
                    )}

                    {mode === 'forgot' && (
                        <>
                            <input type="email" placeholder="Enter registered email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            <button onClick={handleSendOtp}>Send OTP</button>
                            <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
                            <button onClick={handleForgotSubmit}>Reset Password</button>
                            {forgotMessage && <p className="alert">{forgotMessage}</p>}
                            <p className="toggle-link" onClick={() => setMode('login')}>
                                ← Back to Login
                            </p>
                        </>
                    )}
                </div>

                <div className="login-right">
                <div className="illustration-panel">
                    <h2>Welcome Back!</h2>
                    <p>Login to access your dashboard and explore new features.</p>
                    <div dangerouslySetInnerHTML={{ __html: `
                    <lottie-player
                        src="https://assets9.lottiefiles.com/packages/lf20_pprxh53t.json"
                        background="transparent"
                        speed="1"
                        style="width: 300px; height: 300px; margin-top: 30px"
                        loop
                        autoplay
                    ></lottie-player>` }} />
                </div>
                </div>


            </div>
        );
    }

    export default Login;
