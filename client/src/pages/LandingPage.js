import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const TOOLS = [
  { id: 'blog', icon: '📝', name: 'Blog Writer', desc: 'Generate SEO-optimized blog posts in seconds', badge: 'Most Popular' },
  { id: 'code', icon: '💻', name: 'Code Generator', desc: 'Generate and explain code in any language', badge: 'Developer' },
  { id: 'email', icon: '📧', name: 'Email Writer', desc: 'Write professional emails instantly', badge: 'Business' },
  { id: 'social', icon: '📱', name: 'Social Media', desc: 'Create viral posts for all platforms', badge: 'Marketing' },
  { id: 'essay', icon: '📄', name: 'Essay Writer', desc: 'Write well-structured essays and articles', badge: 'Academic' },
  { id: 'summary', icon: '⚡', name: 'Summarizer', desc: 'Summarize any text into key points', badge: 'Productivity' },
];

export default function LandingPage() {
  return (
    <div className="landing">
      <Navbar />
      <div className="hero">
        <div className="hero-badge">🚀 Powered by Claude AI</div>
        <h1>Write 10x Faster<br />with <span>AI Magic</span></h1>
        <p>Generate blogs, emails, code, social posts and more in seconds. Your AI writing assistant is here.</p>
        <div className="hero-btns">
          <Link to="/auth" className="btn-primary">Start for Free →</Link>
          <Link to="/pricing" className="btn-secondary">View Pricing</Link>
        </div>
      </div>

      <div className="tools-section">
        <div className="section-title">
          <h2>Powerful AI Tools</h2>
          <p>Everything you need to write better, faster</p>
        </div>
        <div className="tools-grid">
          {TOOLS.map(tool => (
            <Link to="/auth" key={tool.id} className="tool-card">
              <div className="tool-icon">{tool.icon}</div>
              <h3>{tool.name}</h3>
              <p>{tool.desc}</p>
              <div className="tool-badge">{tool.badge}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
