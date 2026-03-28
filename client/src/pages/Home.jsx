import React, { useEffect, useState } from 'react'
import { useAuthContext } from '../contexts/AuthContext'
import { Link } from 'react-router-dom';
import api from '../services/api';
import '../styles/home.css'

const Home = () => {
  const { user } = useAuthContext();
  const [homeMsg, setHomeMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHome() {
      try {
        const res = await api.get("/api")
        const { message } = res.data
        setHomeMsg(message);
      } catch (error) {
        console.error('Error fetching home:', error);
        setHomeMsg("Welcome to Online Chat!");
      } finally {
        setLoading(false);
      }
    }
    fetchHome();
  }, []);

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="welcome-section">
          <div className="greeting">
            <h1>Welcome, <span className="username">{user?.username}</span>!</h1>
            <p className="subtitle">You're connected to Online Chat</p>
          </div>

          {!loading && homeMsg && (
            <div className="status-message">
              <p>✓ {homeMsg}</p>
            </div>
          )}
        </div>

        <div className="features-section">
          <h2>Get Started</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Real-time Chat</h3>
              <p>Send and receive messages instantly with friends</p>
              <Link to="/chat" className="feature-btn">Start Chatting</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Connect</h3>
              <p>See who's online and manage your contacts</p>
              <Link to="/chat" className="feature-btn">View Users</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Experience ultra-fast messaging with Socket.IO</p>
              <Link to="/chat" className="feature-btn">Explore</Link>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h2>Ready to chat?</h2>
          <p>Join conversations with other users online</p>
          <Link to="/chat" className="cta-button">
            Go to Chat Room →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home
