import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const tools = [
  { icon: '📝', name: 'Blog Writer', desc: 'Generate SEO blog posts', path: '/tool/blog', credits: 3 },
  { icon: '💻', name: 'Code Generator', desc: 'Generate & explain code', path: '/tool/code', credits: 2 },
  { icon: '📧', name: 'Email Writer', desc: 'Professional emails fast', path: '/tool/email', credits: 1 },
  { icon: '📱', name: 'Social Media', desc: 'Viral posts for all platforms', path: '/tool/social', credits: 1 },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalGenerations: 0, recentHistory: [] });

  useEffect(() => {
    axios.get('/api/user/dashboard').then(res => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <h1>Welcome back, {user?.username}! 👋</h1>
          <p>What would you like to create today?</p>
        </div>

        {user?.plan === 'free' && user?.credits <= 3 && (
          <div className="upgrade-prompt">
            <p>⚡ You have <span>{user?.credits} credits</span> left. Upgrade for unlimited access!</p>
            <Link to="/pricing" className="btn-nav">Upgrade Now →</Link>
          </div>
        )}

        <div className="dashboard-grid">
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">{user?.plan === 'free' ? user?.credits : '∞'}</div>
            <div className="stat-label">Credits Left</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-value">{stats.totalGenerations}</div>
            <div className="stat-label">Total Generations</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💎</div>
            <div className="stat-value" style={{fontSize:20, textTransform:'capitalize'}}>{user?.plan}</div>
            <div className="stat-label">Current Plan</div>
          </div>
        </div>

        <h2 style={{fontSize:20, fontWeight:700, marginBottom:20}}>AI Tools</h2>
        <div className="tools-grid">
          {tools.map(tool => (
            <Link to={tool.path} className="tool-card" key={tool.path}>
              <div className="tool-icon">{tool.icon}</div>
              <h3>{tool.name}</h3>
              <p>{tool.desc}</p>
              <span className="tool-credits">{tool.credits} credit{tool.credits > 1 ? 's' : ''}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
