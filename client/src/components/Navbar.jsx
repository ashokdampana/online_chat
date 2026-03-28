import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthContext } from '../contexts/AuthContext'
import '../styles/navbar.css'

const Navbar = () => {
    const { user, logoutUser } = useAuthContext()
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    }

  return (
    <header className="navbar">
        <div className="navbar-container">
            <Link to='/' className="navbar-brand">
                <span className="logo-icon">💬</span>
                <span className="logo-text">ChatHub</span>
            </Link>

            <nav className={`navbar-nav ${mobileMenuOpen ? 'active' : ''}`}>
                <Link to='/' className="nav-link">Home</Link>
                {user && <Link to='/chat' className="nav-link">Chat</Link>}
                
                {user ? (
                    <div className="user-menu">
                        <span className="user-name">{user.username}</span>
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="auth-links">
                        <Link to='/login' className="nav-link login-link">Login</Link>
                        <Link to='/register' className="nav-link register-link">Register</Link>
                    </div>
                )}
            </nav>

            <div className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    </header>
  )
}

export default Navbar