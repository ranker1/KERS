import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import DispatcherDashboard from './pages/DispatcherDashboard';
import ResponderDashboard from './pages/ResponderDashboard';
import HospitalDashboard from './pages/HospitalDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';
import './App.css';

// Home page redirects based on auth status
const HomePage = () => {
  const { user, userRole, loading } = useAuth();

  if (loading) {
    return <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh' 
    }}>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to appropriate dashboard based on role
  switch (userRole) {
    case 'dispatcher':
      return <Navigate to="/dispatcher" replace />;
    case 'responder':
      return <Navigate to="/responder" replace />;
    case 'hospital':
      return <Navigate to="/hospital" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            
            <Route 
              path="/dispatcher" 
              element={
                <ProtectedRoute allowedRoles={['dispatcher']}>
                  <DispatcherDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/responder" 
              element={
                <ProtectedRoute allowedRoles={['responder']}>
                  <ResponderDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/hospital" 
              element={
                <ProtectedRoute allowedRoles={['hospital']}>
                  <HospitalDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
