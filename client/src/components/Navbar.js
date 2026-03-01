import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <Link to={user ? '/dashboard' : '/'} className="nav-logo">✍️ WriteAI</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <Link to="/pricing" className="nav-link">Pricing</Link>
            <Link to="/history" className="nav-link">History</Link>
            <div className="nav-credits">⚡ {user.credits} credits</div>
            <button onClick={handleLogout} className="nav-btn" style={{background:'transparent', border:'1px solid #333', color:'#888'}}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/pricing" className="nav-link">Pricing</Link>
            <Link to="/auth" className="nav-btn">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}
