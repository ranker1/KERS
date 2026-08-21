import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const ResponderDashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>First Responder</h1>
          <div className="header-actions">
            <span className="user-email">{user?.email}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="status-banner available">
          <p>Status: Available</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Your Unit</h3>
            <p className="stat-number">-</p>
            <p className="stat-label">Not assigned yet</p>
          </div>

          <div className="dashboard-card">
            <h3>Active Emergency</h3>
            <p className="stat-number">None</p>
            <p className="stat-label">Awaiting dispatch</p>
          </div>

          <div className="dashboard-card">
            <h3>Today's Responses</h3>
            <p className="stat-number">0</p>
            <p className="stat-label">Cases completed</p>
          </div>
        </div>

        <div className="feature-section">
          <h2>Coming Soon</h2>
          <ul>
            <li>🚨 Receive emergency assignments</li>
            <li>🗺️ Turn-by-turn navigation</li>
            <li>📍 Real-time location tracking</li>
            <li>✅ Update emergency status</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default ResponderDashboard;
