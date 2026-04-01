import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, ArrowLeft } from 'lucide-react';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await register(email, password, role);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to register account.');
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }}>
       <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
            <div style={{ background: 'var(--primary)', color: 'white', padding: '15px', borderRadius: '50%' }}>
              <UserPlus size={32} />
            </div>
          </div>
          <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>Create an Account</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '30px' }}>Join the community today</p>
          
          {error && <div style={{ background: '#fef2f2', color: 'var(--error)', padding: '10px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" required className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
            </div>
            
            <div className="form-group">
              <label className="form-label">Account Type</label>
              <select className="form-input" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">Standard User</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '30px' }}>
              <label className="form-label">Password</label>
              <input type="password" required minLength={6} className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>Sign Up</button>
          </form>
          
          <div style={{ marginTop: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
            Already have an account? <Link to="/login" style={{ fontWeight: 600 }}>Log In</Link>
          </div>
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <ArrowLeft size={16} /> Back to Home
            </Link>
          </div>
       </div>
    </div>
  );
}
