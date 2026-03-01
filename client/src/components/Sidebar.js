import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const tools = [
  { icon: '📝', name: 'Blog Writer', path: '/tool/blog' },
  { icon: '💻', name: 'Code Generator', path: '/tool/code' },
  { icon: '📧', name: 'Email Writer', path: '/tool/email' },
  { icon: '📱', name: 'Social Media', path: '/tool/social' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const creditsPercent = user?.plan === 'free' ? (user?.credits / 10) * 100 : 100;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">✦ WriteAI</div>
      <nav className="sidebar-nav">
        <Link to="/dashboard" className={`sidebar-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>
          🏠 Dashboard
        </Link>
        <div style={{fontSize:11, color:'#555', padding:'12px 12px 4px', textTransform:'uppercase', letterSpacing:'0.5px'}}>AI Tools</div>
        {tools.map(tool => (
          <Link key={tool.path} to={tool.path} className={`sidebar-link ${location.pathname === tool.path ? 'active' : ''}`}>
            {tool.icon} {tool.name}
          </Link>
        ))}
        <Link to="/history" className={`sidebar-link ${location.pathname === '/history' ? 'active' : ''}`}>
          📜 History
        </Link>
        <Link to="/pricing" className={`sidebar-link`}>
          💎 Upgrade Plan
        </Link>
      </nav>
      <div className="sidebar-bottom">
        <div className="user-info">
          <div className="name">{user?.username}</div>
          <div className="plan">{user?.plan} Plan</div>
          {user?.plan === 'free' && (
            <>
              <div className="credits-bar"><div className="credits-fill" style={{width: `${creditsPercent}%`}}></div></div>
              <div className="credits-text">{user?.credits} credits left</div>
            </>
          )}
          {user?.plan !== 'free' && <div className="credits-text" style={{color:'#7c3aed'}}>Unlimited ∞</div>}
        </div>
        <button className="sidebar-link" onClick={handleLogout} style={{color:'#ff6b6b'}}>🚪 Logout</button>
      </div>
    </div>
  );
}
