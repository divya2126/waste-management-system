import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LogOut, CheckCircle, ShieldUser, TrendingUp, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('/api/tasks');
      setTasks(res.data.tasks || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id) => {
    try {
      await axios.patch(`/api/tasks/${id}/verify`);
      fetchTasks();
    } catch (e) {
      alert('Error verifying task');
    }
  };

  const handleStart = async (id) => {
    try {
      await axios.patch(`/api/tasks/${id}/start`);
      fetchTasks();
    } catch (e) {
      alert('Error starting task');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar" style={{ background: '#0f172a' }}>
        <div style={{ padding: '30px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldUser size={28} color="#ef4444" />
          <h2 style={{ color: 'white' }}>WMS Admin</h2>
        </div>
        <nav style={{ flex: 1, marginTop: '20px' }}>
          <Link to="/admin" className="nav-link active"><AlertCircle size={20} /> Complaints List</Link>
          <Link to="/leaderboard" className="nav-link"><TrendingUp size={20} /> Top Users</Link>
        </nav>
        <div style={{ padding: '20px' }}>
          <button onClick={handleLogout} className="btn" style={{ width: '100%', background: 'rgba(255,255,255,0.1)', color: 'white' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div style={{ marginBottom: '40px' }}>
          <h1>Admin Control Panel</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage and verify reported waste complaints.</p>
        </div>

        <div className="glass-panel" style={{ padding: '30px' }}>
          <h2 style={{ marginBottom: '20px' }}>Registered Complaints Overview</h2>
          
          {loading ? (
            <p>Loading tasks...</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '15px' }}>Date</th>
                    <th style={{ padding: '15px' }}>Location</th>
                    <th style={{ padding: '15px' }}>Category</th>
                    <th style={{ padding: '15px' }}>Status</th>
                    <th style={{ padding: '15px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(task => (
                    <tr key={task._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '15px' }}>{new Date(task.date).toLocaleDateString()}</td>
                      <td style={{ padding: '15px', fontWeight: 500 }}>{task.address}</td>
                      <td style={{ padding: '15px', textTransform: 'capitalize' }}>{task.type}</td>
                      <td style={{ padding: '15px' }}>
                        <span style={{ 
                          padding: '5px 10px', 
                          borderRadius: '20px', 
                          fontSize: '0.85rem',
                          background: task.status === 'verified' ? '#dcfce7' : task.status === 'in-progress' ? '#fef9c3' : '#f1f5f9',
                          color: task.status === 'verified' ? '#166534' : task.status === 'in-progress' ? '#854d0e' : '#475569'
                        }}>
                          {task.status}
                        </span>
                      </td>
                      <td style={{ padding: '15px' }}>
                        {task.status === 'pending' && (
                          <button onClick={() => handleStart(task._id)} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>
                            Start Collection
                          </button>
                        )}
                        {task.status === 'in-progress' && (
                          <button onClick={() => handleVerify(task._id)} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.9rem', display: 'flex', gap: '5px' }}>
                            <CheckCircle size={14} /> Verify & Reward
                          </button>
                        )}
                        {task.status === 'verified' && <span style={{ color: 'var(--text-muted)' }}>Completed</span>}
                      </td>
                    </tr>
                  ))}
                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>No complaints recorded yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
