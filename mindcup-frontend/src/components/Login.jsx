import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/Auth.css';

export default function Login({ onClose, onSwitchToRegister }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      onClose();
    } else {
      setError(result.message || 'Login failed. Please try again.');
    }

    setLoading(false);
  };

  const content = (
    <div className="auth-container">
      {onClose && <button className="close-btn" onClick={onClose}>✕</button>}
      <h2>Welcome Back!</h2>
      <p className="auth-subtitle">Login to continue your wellness journey</p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="auth-submit-btn"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div className="auth-footer">
        <p>Don't have an account?</p>
        <button className="auth-switch-btn" onClick={onSwitchToRegister}>
          Create Account
        </button>
      </div>

      <div className="demo-accounts">
        <p className="demo-title">Demo Accounts:</p>
        <p className="demo-info">User: user@mindcup.com / password123</p>
        <p className="demo-info">Psychologist: psychologist@mindcup.com / password123</p>
      </div>
    </div>
  );

  if (!onClose) {
    return (
      <main className="page-main">
        <div className="page-card auth-page-card auth-modal">
          {content}
        </div>
      </main>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content auth-modal" onClick={(e) => e.stopPropagation()}>
        {content}
      </div>
    </div>
  );
}
