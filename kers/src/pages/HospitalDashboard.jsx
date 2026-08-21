import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const HospitalDashboard = () => {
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
          <h1>Hospital Coordination</h1>
          <div className="header-actions">
            <span className="user-email">{user?.email}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Incoming Cases</h3>
            <p className="stat-number">0</p>
            <p className="stat-label">En route to facility</p>
          </div>

          <div className="dashboard-card">
            <h3>Today's Admissions</h3>
            <p className="stat-number">0</p>
            <p className="stat-label">Via EMS</p>
          </div>

          <div className="dashboard-card">
            <h3>Average ETA</h3>
            <p className="stat-number">-</p>
            <p className="stat-label">For incoming</p>
          </div>
        </div>

        <div className="feature-section">
          <h2>Coming Soon</h2>
          <ul>
            <li>🏥 View incoming emergency cases</li>
            <li>⏱️ Monitor patient ETAs</li>
            <li>📋 Emergency details and threat levels</li>
            <li>📊 Prepare resources based on case info</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default HospitalDashboard;
