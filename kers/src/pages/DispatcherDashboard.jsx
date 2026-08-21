import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './DispatcherDashboard.css';

const DispatcherDashboard = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const stats = {
    active: 2,
    available: 4,
    today: 3,
    avgResponse: '8m'
  };

  const activeEmergencies = [
    {
      id: 'EM-041',
      location: 'Kibera, Nairobi',
      incident: 'Road accident, 2 casualties',
      threat: 'RED',
      unit: 'AMB-02',
      status: 'En route',
      eta: '6 min'
    },
    {
      id: 'EM-040',
      location: 'Westlands, Nairobi',
      incident: 'Cardiac arrest, 1 patient',
      threat: 'YELLOW',
      unit: 'AMB-04',
      status: 'On scene',
      eta: '—'
    }
  ];

  const units = [
    { id: 'AMB-01', type: 'Basic Life Support', status: 'available' },
    { id: 'AMB-02', type: 'Advanced Life Support', status: 'en_route' },
    { id: 'AMB-03', type: 'Basic Life Support', status: 'available' },
    { id: 'AMB-04', type: 'Paramedic Unit', status: 'on_scene' }
  ];

  const activityLog = [
    { time: '09:41', action: 'EM-041 received', details: 'Caller reported road accident on Kibera Drive. GPS captured. AMB-02 dispatched.', type: 'neutral' },
    { time: '09:28', action: 'AMB-04 on scene', details: 'EM-040, Westlands. Cardiac patient stabilizing.', type: 'neutral' },
    { time: '08:55', action: 'EM-039 resolved', details: 'AMB-01 cleared. Patient transported to Kenyatta National Hospital.', type: 'success' }
  ];

  return (
    <div className="dispatch-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <nav className="sidebar-nav">
          <button className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
          </button>
          <button className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          </button>
          <button className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
          </button>
          <button className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </button>
          <button className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dispatch-main">
        {/* Header */}
        <header className="dispatch-header">
          <div className="header-left">
            <div className="status-dot"></div>
            <div className="header-titles">
              <h1>KERS Dispatch Console</h1>
              <p className="user-email">user@kers.go.ke</p>
            </div>
          </div>
          
          <div className="header-actions">
            <div className="user-badge">
              <span className="user-initials">DS</span>
              <span className="user-role">Dispatcher</span>
            </div>
            <button onClick={handleLogout} className="logout-button">
              Log out
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">☐</span>
              <span className="stat-label">ACTIVE</span>
            </div>
            <div className="stat-value active">{stats.active}</div>
            <div className="stat-sublabel">Emergencies in progress</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">☐</span>
              <span className="stat-label">AVAILABLE</span>
            </div>
            <div className="stat-value available">{stats.available}</div>
            <div className="stat-sublabel">Units ready to dispatch</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">☐</span>
              <span className="stat-label">TODAY</span>
            </div>
            <div className="stat-value today">{stats.today}</div>
            <div className="stat-sublabel">Cases handled</div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">☐</span>
              <span className="stat-label">AVG RESPONSE</span>
            </div>
            <div className="stat-value avg">{stats.avgResponse}</div>
            <div className="stat-sublabel">Today's average</div>
          </div>
        </div>

        {/* Active Emergencies */}
        <section className="emergencies-section">
          <div className="section-header">
            <div>
              <span className="section-icon">☐</span>
              <h2>Active emergencies</h2>
            </div>
            <button className="log-call-btn">
              ☐ Log call <svg style={{marginLeft: '6px'}} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </button>
          </div>

          <div className="emergencies-table">
            <div className="table-header">
              <div>ID</div>
              <div>LOCATION</div>
              <div>INCIDENT</div>
              <div>THREAT</div>
              <div>UNIT</div>
              <div>STATUS</div>
              <div>ETA</div>
            </div>

            {activeEmergencies.map(emergency => (
              <div key={emergency.id} className="table-row">
                <div className="cell-id">{emergency.id}</div>
                <div className="cell-location">{emergency.location}</div>
                <div className="cell-incident">{emergency.incident}</div>
                <div className={`cell-threat threat-${emergency.threat.toLowerCase()}`}>
                  <span className="threat-dot">●</span> {emergency.threat}
                </div>
                <div className="cell-unit">{emergency.unit}</div>
                <div className={`cell-status status-${emergency.status.toLowerCase().replace(' ', '-')}`}>
                  {emergency.status}
                </div>
                <div className="cell-eta">{emergency.eta}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Response Units */}
        <section className="units-section">
          <div className="section-header">
            <div>
              <span className="section-icon">☐</span>
              <h2>Response units</h2>
            </div>
          </div>

          <div className="units-grid">
            {units.map(unit => (
              <div key={unit.id} className="unit-card">
                <div className="unit-id">{unit.id}</div>
                <div className="unit-type">{unit.type}</div>
                <div className={`unit-status status-${unit.status}`}>
                  <span className="status-icon">☐</span>
                  {unit.status === 'available' && 'Available'}
                  {unit.status === 'en_route' && 'En route'}
                  {unit.status === 'on_scene' && 'On scene'}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Activity Log */}
        <section className="activity-section">
          <div className="section-header">
            <div>
              <span className="section-icon">☐</span>
              <h2>Activity log</h2>
            </div>
          </div>

          <div className="activity-log">
            {activityLog.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className="activity-time">{activity.time}</div>
                <div className={`activity-icon ${activity.type === 'success' ? 'success' : ''}`}>☐</div>
                <div className="activity-message">
                  <strong>{activity.action}</strong> — {activity.details}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DispatcherDashboard;
