import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/ai/history')
      .then(res => setHistory(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="history-content">
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 32}}>
          <h1 style={{fontSize: 28, fontWeight: 700}}>📜 Generation History</h1>
          <Link to="/dashboard" style={{color:'#7c3aed', textDecoration:'none', fontSize: 14}}>← Back to Dashboard</Link>
        </div>
        {loading ? <div className="loading-screen"><div className="spinner"></div></div> :
         history.length === 0 ? (
          <div style={{textAlign:'center', padding: 60, color:'#888'}}>
            <div style={{fontSize: 48, marginBottom: 16}}>📭</div>
            <p>No generations yet. <Link to="/dashboard" style={{color:'#7c3aed'}}>Start creating!</Link></p>
          </div>
        ) : history.map(item => (
          <div key={item._id} className="history-item">
            <div className="history-item-header">
              <span className="history-tool">{item.tool}</span>
              <span className="history-date">{new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="history-prompt">📝 {item.prompt}</div>
            <div className="history-result">{item.result}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
