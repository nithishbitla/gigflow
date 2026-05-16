import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]   = useState({ email: 'ritik@servicehive.tech', password: 'Admin@123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)', fontFamily: 'DM Sans, sans-serif',
    }}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--glass-border)',
        borderRadius: 16, padding: '40px 36px', width: 380,
        display: 'flex', flexDirection: 'column', gap: 20,
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'Syne,sans-serif', fontSize: 26, fontWeight: 800, marginBottom: 6 }}>
            GigFlow
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 14 }}>Sign in to your workspace</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {['email', 'password'].map(field => (
            <div key={field} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.8px' }}>
                {field}
              </label>
              <input
                type={field}
                value={form[field]}
                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                style={{
                  background: 'var(--glass)', border: '1px solid var(--glass-border)',
                  borderRadius: 8, padding: '10px 14px', color: 'var(--text)',
                  fontSize: 14, outline: 'none', fontFamily: 'DM Sans, sans-serif',
                }}
                required
              />
            </div>
          ))}

          {error && <p style={{ color: 'var(--danger)', fontSize: 13, textAlign: 'center' }}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            style={{
              background: 'var(--accent)', border: 'none', borderRadius: 8,
              color: '#fff', fontSize: 14, fontWeight: 600, padding: '12px',
              cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? .7 : 1,
              fontFamily: 'DM Sans, sans-serif', marginTop: 6,
            }}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>
          Demo: ritik@servicehive.tech / Admin@123
        </p>
      </div>
    </div>
  );
}
