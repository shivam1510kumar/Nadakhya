
import { useEffect, useState } from 'react';
import './App.css';

import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import { auth, db } from './firebase'; // ✅ Firebase Auth & Firestore imports

import CibilCheck from './components/CibilCheck';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import LoginHistory from './components/LoginHistory/LoginHistory';
import Navbar from './components/Navbar';
import Notifications from './components/Notifications';
import PinPage from './components/PinPage';
import Profile from './components/Profile';
import Reports from './components/Reports';
import Sidebar from './components/Sidebar';


function App() {
  const [user, setUser] = useState(null);
  const [isPinVerified, setIsPinVerified] = useState(false);
  const [activePage, setActivePage] = useState('Dashboard');
  const [notifications, setNotifications] = useState([]); // 🔔 Notifications state

  // ✅ Automatically listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const docRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const fullUserData = { uid: firebaseUser.uid, ...docSnap.data() };
            setUser(fullUserData);
            localStorage.setItem('loggedUser', JSON.stringify(fullUserData));

            const pinStatus = sessionStorage.getItem('pinVerified');
            setIsPinVerified(pinStatus === 'true');

            const snapshot = await getDocs(collection(db, 'notifications'));
            setNotifications(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
          } else {
            console.error('User profile not found in Firestore');
            setUser(null);
          }
        } catch (err) {
          console.error('Error loading user profile:', err);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsPinVerified(false);
    localStorage.setItem('loggedUser', JSON.stringify(userData));
    sessionStorage.removeItem('pinVerified');
  };

  const handlePinVerify = () => {
    setIsPinVerified(true);
    sessionStorage.setItem('pinVerified', 'true');
  };

  const handleLogout = async () => {
    await signOut(auth); // 🔐 Firebase logout
    localStorage.removeItem('loggedUser');
    sessionStorage.removeItem('pinVerified');
    setUser(null);
    setIsPinVerified(false);
    setActivePage('Dashboard');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (user && !isPinVerified) {
    return <PinPage onVerify={handlePinVerify} onLogout={handleLogout} />;
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar
        onLogout={handleLogout}
        onNavigate={setActivePage}
        profile={user}
        active={activePage}
      />
      <div style={{ marginLeft: '220px', width: '100%' }}>
        <Navbar />
        {activePage === 'Dashboard' && <Dashboard profile={user} />}
        {activePage === 'Profile' && <Profile profile={user} setProfile={setUser} />}
        {activePage === 'CIBIL' && <CibilCheck />}
        {activePage === 'Reports' && <Reports />}
        {activePage === 'Notifications' && <Notifications profile={user} notifications={notifications} />}
        {activePage === 'LoginHistory' && <LoginHistory />}

      </div>
    </div>
  );
}

export default App;
