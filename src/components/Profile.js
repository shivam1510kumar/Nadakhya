        import { useEffect, useRef, useState } from 'react';
import { auth, db, storage } from "../firebase"; // already initialized
import './Profile.css';

        import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

        const Profile = ({ profile, setProfile }) => {
        const fileInputRef = useRef(null);
        const [editedProfile, setEditedProfile] = useState(null);
        const [previewImg, setPreviewImg] = useState('');
        const [loading, setLoading] = useState(true);

        const uid = auth.currentUser?.uid;

        useEffect(() => {
    const fetchProfile = async () => {
        console.log("Current UID:", uid);
        if (uid) {
        try {
            const docRef = doc(db, 'users', uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
            const data = docSnap.data();
            console.log("✅ Fetched Profile Data:", data);
            setEditedProfile(data);
            setPreviewImg(data.image || '');
            }
        } catch (err) {
            console.error('Error fetching user data:', err);
        }
        }
        setLoading(false);
    };

    fetchProfile();
    }, [uid]);


        const handleChange = (e) => {
            const { name, value } = e.target;
            setEditedProfile((prev) => ({ ...prev, [name]: value }));
        };

        const handleImageUpload = async (e) => {
            const file = e.target.files[0];
            if (file && uid) {
            try {
                const imageRef = ref(storage, `profilePhotos/${uid}`);
                await uploadBytes(imageRef, file);
                const url = await getDownloadURL(imageRef);
                setPreviewImg(url);
                setEditedProfile((prev) => ({ ...prev, image: url }));
            } catch (err) {
                console.error("Image upload failed:", err);
            }
            }
        };

        const handleSave = async () => {
            if (!uid || !editedProfile) return;
            const updated = { ...editedProfile, image: previewImg };

            try {
            await setDoc(doc(db, 'users', uid), updated);
            setProfile(updated);
            alert('Profile updated successfully!');
            } catch (err) {
            console.error("Failed to save profile:", err);
            }
        };

        if (loading || !editedProfile) return <div className="profile-loader">Loading profile...</div>;

        return (
            <div className="profile-wrapper">
            <div className="profile-card">
                <div className="photo-section">
                <div className="photo-box" onClick={() => fileInputRef.current.click()}>
                    <img
                    src={previewImg || '/default-avatar.png'}
                    alt="Profile"
                    className="profile-photo"
                    />
                    <div className="edit-overlay">Change</div>
                    <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleImageUpload}
                    />
                </div>
                </div>

                <div className="user-info">
                <h2>{editedProfile.name || 'User Name'}</h2>
                <p>{editedProfile.role || 'User Role'}</p>
                <span>{editedProfile.email}</span>
                </div>
            </div>

            <div className="form-card">
                <div className="form-grid">
                <div className="form-group">
                    <label>Full Name</label>
                    <input name="name" value={editedProfile.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input name="email" type="email" value={editedProfile.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Role</label>
                    <input name="role" value={editedProfile.role} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Phone</label>
                    <input name="phone" type="tel" value={editedProfile.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Address</label>
                    <input name="address" value={editedProfile.address} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>ID Proof Type</label>
                    <select name="idType" value={editedProfile.idType} onChange={handleChange}>
                    <option value="Aadhar">Aadhar</option>
                    <option value="PAN">PAN</option>
                    <option value="Passport">Passport</option>
                    <option value="Driving License">Driving License</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>ID Number</label>
                    <input name="idNumber" value={editedProfile.idNumber} onChange={handleChange} />
                </div>
                </div>
                <button className="save-btn" onClick={handleSave}>Save Changes</button>
            </div>
            </div>
        );
        };

        export default Profile;
