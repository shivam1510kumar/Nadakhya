
    import './Navbar.css';
import UserProfile from './UserProfile';

    const Navbar = () => {
    return (
        <div className="top-navbar">
        <div className="navbar-left">
            <h1>📊 TECH VISION</h1>
        </div>

        
        <UserProfile/>
        </div>
    );
    };

    export default Navbar;
