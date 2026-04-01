import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LogOut, PlusCircle, Leaf, Trophy, FileText, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const { user, logout, reloadUser } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ category: 'plastic', location: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Handle form submission for a new complaint/report
  const submitReport = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      // Backend expects 'name', 'mobile', 'email', 'category', 'location', 'pictures'
      // We pass category and location, server uses jwt user email.
      const data = new FormData();
      data.append('category', formData.category);
      data.append('location', formData.location);
      data.append('description', formData.description);

      await axios.post('/api/report', data);
      
      setMessage('Complaint successfully registered! +10 Points earned.');
      setFormData({ category: 'plastic', location: '', description: '' });
      await reloadUser(); // Refresh user points
    } catch (err) {
      setMessage('Failed to register complaint.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ padding: '30px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Leaf size={28} color="white" />
          <h2 style={{ color: 'white' }}>WMS User</h2>
        </div>
        <nav style={{ flex: 1, marginTop: '20px' }}>
          <Link to="/dashboard" className="nav-link active"><FileText size={20} /> File Complaint</Link>
          <Link to="/leaderboard" className="nav-link"><Trophy size={20} /> Leaderboard</Link>
        </nav>
        <div style={{ padding: '20px' }}>
          <button onClick={handleLogout} className="btn" style={{ width: '100%', background: 'rgba(255,255,255,0.1)', color: 'white' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1>Hello, {user?.email.split('@')[0]}</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back to your green dashboard.</p>
          </div>
          <div className="glass-panel" style={{ padding: '15px 30px', display: 'flex', alignItems: 'center', gap: '15px', background: 'var(--primary)', color: 'white' }}>
            <Trophy size={24} />
            <div>
              <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Your Points</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{user?.points || 0}</div>
            </div>
          </div>
        </div>

        <div className="grid-cards">
          {/* Form Card */}
          <div className="glass-panel" style={{ padding: '30px', gridColumn: 'span 2' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}><PlusCircle color="var(--primary)" /> Register a Complaint / Report Waste</h2>
            
            {message && (
              <div style={{ background: message.includes('Failed') ? '#fef2f2' : '#e0f2e9', color: message.includes('Failed') ? 'var(--error)' : 'var(--primary)', padding: '15px', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                {message.includes('Failed') ? null : <CheckCircle size={20} />} {message}
              </div>
            )}

            <form onSubmit={submitReport} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Waste Category</label>
                <select className="form-input" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                  <option value="plastic">Plastic</option>
                  <option value="organic">Organic</option>
                  <option value="electronic">Electronic</option>
                  <option value="glass">Glass/Metal</option>
                  <option value="other">Other Hazardous</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Location</label>
                <input type="text" required className="form-input" placeholder="Enter Full Address or Coordinates" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Additional Description</label>
                <textarea className="form-input" rows="3" placeholder="Describe the severity or specifics..." value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading} style={{ alignSelf: 'flex-start', padding: '12px 30px' }}>
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </form>
          </div>

          {/* Transactions Card */}
          <div className="glass-panel" style={{ padding: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Recent Activity</h2>
            {user?.transactions?.length > 0 ? (
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {user.transactions.map((tx, idx) => (
                  <li key={idx} style={{ padding: '15px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <strong style={{ color: tx.type === 'earned' ? 'var(--primary)' : 'var(--error)' }}>
                        {tx.type === 'earned' ? '+' : '-'}{tx.points} points
                      </strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(tx.date).toLocaleDateString()}</span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>{tx.description}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>No recent activity. Start reporting to earn points!</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
