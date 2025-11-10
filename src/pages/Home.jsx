import { auth } from '../Firebase';
import './Home.css';

function Home() {
  const user = auth.currentUser;

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="welcome-card">
          <h1 className="welcome-title">Welcome Back! 🎉</h1>
          <p className="welcome-subtitle">
            You're successfully logged in
          </p>
          
          <div className="user-info">
            <div className="user-avatar">
              {user?.email?.[0]?.toUpperCase()}
            </div>
            <div className="user-details">
              <p className="user-email">{user?.email}</p>
              <span className="verified-badge">✓ Verified</span>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <h3>Dashboard</h3>
              <p>Manage your account</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <h3>Projects</h3>
              <p>View your projects</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⚙️</div>
              <h3>Settings</h3>
              <p>Customize preferences</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;