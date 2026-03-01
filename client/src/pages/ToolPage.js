import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const TOOL_CONFIG = {
  blog: { icon: '📝', name: 'Blog Writer', desc: 'Generate SEO-optimized blog posts', placeholder: 'e.g. Top 10 tips for productivity in 2025', examples: ['Benefits of meditation for students', 'How to learn coding fast', 'Future of AI in healthcare'] },
  code: { icon: '💻', name: 'Code Generator', desc: 'Generate code in any language', placeholder: 'e.g. Build a REST API in Node.js with Express', examples: ['Login form with React hooks', 'MongoDB CRUD operations', 'Python web scraper'] },
  email: { icon: '📧', name: 'Email Writer', desc: 'Write professional emails', placeholder: 'e.g. Follow up email after job interview', examples: ['Request a meeting with client', 'Apology email to customer', 'Job application email'] },
  social: { icon: '📱', name: 'Social Media Writer', desc: 'Create viral social posts', placeholder: 'e.g. Launching my new mobile app', examples: ['New product launch', 'Motivational Monday post', 'Tech tips for developers'] },
  essay: { icon: '📄', name: 'Essay Writer', desc: 'Write well-structured essays', placeholder: 'e.g. Impact of social media on mental health', examples: ['Climate change solutions', 'Artificial intelligence in education', 'Women empowerment in India'] },
  summary: { icon: '⚡', name: 'Summarizer', desc: 'Summarize any text into key points', placeholder: 'Paste your text or topic here...', examples: ['Summarize a research paper', 'Key points from a meeting', 'News article summary'] },
};

export default function ToolPage() {
  const { toolId } = useParams();
  const { updateUser, user } = useAuth();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const tool = TOOL_CONFIG[toolId];
  if (!tool) { navigate('/dashboard'); return null; }

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true); setError(''); setResult('');
    try {
      const res = await axios.post('/api/ai/generate', { tool: toolId, prompt });
      setResult(res.data.result);
      updateUser({ credits: res.data.creditsLeft });
    } catch (err) {
      setError(err.response?.data?.message || 'Generation failed. Please try again.');
    } finally { setLoading(false); }
  };

  const copy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-page">
      <Navbar />
      <div className="tool-content">
        <div className="tool-header">
          <Link to="/dashboard" className="back-btn">← Back to Dashboard</Link>
          <h1>{tool.icon} {tool.name}</h1>
          <p>{tool.desc}</p>
        </div>

        <div className="tool-form">
          <label>What do you want to write about?</label>
          <textarea className="tool-textarea" placeholder={tool.placeholder} value={prompt}
            onChange={e => setPrompt(e.target.value)} rows={5} />
          <div className="examples">
            <span style={{fontSize: 12, color: '#555'}}>Try:</span>
            {tool.examples.map(ex => (
              <span key={ex} className="example-chip" onClick={() => setPrompt(ex)}>{ex}</span>
            ))}
          </div>
          {error && <div className="error-msg" style={{marginTop: 12}}>{error}</div>}
          <button className="generate-btn" onClick={generate} disabled={loading || !prompt.trim()}>
            {loading ? '⏳ Generating...' : `✨ Generate with AI (1 credit)`}
          </button>
        </div>

        {result && (
          <div className="result-box">
            <div className="result-header">
              <h3>✅ Generated Result</h3>
              <button className="copy-btn" onClick={copy}>{copied ? '✅ Copied!' : '📋 Copy'}</button>
            </div>
            <div className="result-text">{result}</div>
            <div className="credits-info">Credits remaining: <span>{user?.credits}</span></div>
          </div>
        )}
      </div>
    </div>
  );
}
