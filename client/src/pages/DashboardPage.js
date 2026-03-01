import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const TOOLS = [
  { id: 'blog', icon: '📝', name: 'Blog Writer', desc: 'SEO-optimized blog posts' },
  { id: 'code', icon: '💻', name: 'Code Generator', desc: 'Generate code in any language' },
  { id: 'email', icon: '📧', name: 'Email Writer', desc: 'Professional emails instantly' },
  { id: 'social', icon: '📱', name: 'Social Media', desc: 'Viral posts for all platforms' },
  { id: 'essay', icon: '📄', name: 'Essay Writer', desc: 'Well-structured essays' },
  { id: 'summary', icon: '⚡', name: 'Summarizer', desc: 'Summarize any text' },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-content">
        <div className="welcome-banner">
          <div>
            <h2>Welcome back, {user?.username}! 👋</h2>
            <p>What would you like to create today?</p>
          </div>
          <div className="plan-badge">⭐ {user?.plan?.toUpperCase()} Plan</div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">{user?.credits}</div>
            <div className="stat-label">Credits Remaining</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-value">{user?.totalGenerations || 0}</div>
            <div className="stat-label">Total Generations</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚀</div>
            <div className="stat-value">{TOOLS.length}</div>
            <div className="stat-label">AI Tools Available</div>
          </div>
        </div>

        <div className="section-header">
          <h3>🛠️ AI Tools</h3>
          <Link to="/history" className="view-all">View History →</Link>
        </div>
        <div className="tools-grid">
          {TOOLS.map(tool => (
            <Link to={`/tool/${tool.id}`} key={tool.id} className="tool-card">
              <div className="tool-icon">{tool.icon}</div>
              <h3>{tool.name}</h3>
              <p>{tool.desc}</p>
              <div className="tool-badge">1 credit</div>
            </Link>
          ))}
        </div>

        {user?.plan === 'free' && (
          <div style={{marginTop: 32, background: 'linear-gradient(135deg, #1a0a2e, #0a1a2e)', border: '1px solid #7c3aed', borderRadius: 16, padding: 24, textAlign: 'center'}}>
            <h3 style={{marginBottom: 8}}>🚀 Upgrade to Pro</h3>
            <p style={{color: '#888', marginBottom: 16}}>Get 500 credits and unlock unlimited writing power!</p>
            <Link to="/pricing" className="btn-primary">Upgrade Now →</Link>
          </div>
        )}
      </div>
    </div>
  );
}
