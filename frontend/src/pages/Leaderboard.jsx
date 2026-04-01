import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Trophy, ArrowLeft, Crown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get('/api/user/leaderboard');
        setUsers(res.data);
      } catch (e) {
        console.error('Error fetching leaderboard');
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', padding: '40px 20px', background: 'var(--bg-start)' }}>
      <div style={{ maxWidth: '800px', width: '100%', margin: '0 auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <Link to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/'} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <ArrowLeft size={20} /> Back
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <Trophy size={48} color="#eab308" style={{ margin: '0 auto 20px auto' }} />
          <h1 style={{ marginBottom: '10px' }}>Ecoway Leaderboard</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Top contributors making out planet cleaner.</p>

          {loading ? (
            <p>Loading ranking...</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {users.map((u, idx) => (
                <div key={u._id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '20px',
                  background: idx === 0 ? '#fef9c3' : idx === 1 ? '#f1f5f9' : idx === 2 ? '#ffedd5' : 'white',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: idx < 3 ? '0 4px 6px -1px rgba(0,0,0,0.05)' : 'none'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ 
                      width: '40px', height: '40px', 
                      borderRadius: '50%', 
                      background: idx === 0 ? '#eab308' : idx === 1 ? '#94a3b8' : idx === 2 ? '#fdba74' : '#e2e8f0',
                      color: idx < 3 ? 'white' : 'var(--text-muted)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 'bold'
                    }}>
                      {idx === 0 ? <Crown size={20} /> : `#${idx + 1}`}
                    </div>
                    <strong style={{ fontSize: '1.1rem' }}>{u.email.split('@')[0]}</strong>
                    {idx === 0 && <span style={{ padding: '2px 8px', background: '#eab308', color: 'white', borderRadius: '12px', fontSize: '0.75rem' }}>Top Contributor</span>}
                  </div>
                  
                  <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    {u.points} pts
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
