import { Link } from 'react-router-dom';
import { Leaf, Gift, Users, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Navbar */}
      <nav className="glass-panel" style={{ margin: '20px', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Leaf size={28} color="var(--primary)" />
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Ecoway WMS</h2>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/leaderboard" style={{ fontWeight: 500 }}>Leaderboard</Link>
          {user ? (
            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="btn btn-primary">
              Dashboard <ArrowRight size={18} />
            </Link>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container" style={{ paddingTop: '80px', paddingBottom: '80px', textAlign: 'center' }}>
        <div className="animate-fade-in">
          <h1 style={{ fontSize: '4rem', marginBottom: '20px', lineHeight: 1.1 }}>
            Smart <span style={{ color: 'var(--primary)' }}>Waste Management</span><br />For a Cleaner Tomorrow.
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 40px auto' }}>
            Join our community in making waste management more efficient and rewarding! Report waste, collect it, and earn tokens.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
            <Link to={user ? "/dashboard" : "/register"} className="btn btn-primary" style={{ padding: '15px 32px', fontSize: '1.1rem' }}>
              Get Started <ArrowRight size={20} />
            </Link>
            <Link to="/leaderboard" className="btn btn-secondary" style={{ padding: '15px 32px', fontSize: '1.1rem' }}>
              View Leaderboard
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid-cards" style={{ marginTop: '100px' }}>
          <div className="glass-panel animate-fade-in delay-100" style={{ padding: '40px', textAlign: 'center' }}>
            <div style={{ background: '#e0f2e9', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--primary)' }}>
              <Leaf size={40} />
            </div>
            <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Eco-Friendly</h3>
            <p style={{ color: 'var(--text-muted)' }}>Contribute to a cleaner environment by reporting and collecting waste efficiently.</p>
          </div>
          
          <div className="glass-panel animate-fade-in delay-200" style={{ padding: '40px', textAlign: 'center' }}>
            <div style={{ background: '#e0f2e9', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--primary)' }}>
              <Gift size={40} />
            </div>
            <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Earn Rewards</h3>
            <p style={{ color: 'var(--text-muted)' }}>Get exclusive tokens and rewards for your contributions to waste management efforts.</p>
          </div>

          <div className="glass-panel animate-fade-in delay-300" style={{ padding: '40px', textAlign: 'center' }}>
            <div style={{ background: '#e0f2e9', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--primary)' }}>
              <Users size={40} />
            </div>
            <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Community-Driven</h3>
            <p style={{ color: 'var(--text-muted)' }}>Be part of a growing community committed to sustainable practices and a greener earth.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
