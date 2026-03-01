import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/Auth.css';

export default function Register({ onClose, onSwitchToLogin }) {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    role: 'user',
    specialization: '',
    tier: 'Junior',
    bio: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const additionalData = {};
    if (formData.role === 'psychologist') {
      additionalData.specialization = formData.specialization;
      additionalData.tier = formData.tier;
      additionalData.bio = formData.bio;
    }

    const result = await register(
      formData.email,
      formData.password,
      formData.name,
      formData.role,
      additionalData
    );

    if (result.success) {
      onClose();
    } else {
      setError(result.message || 'Registration failed. Please try again.');
    }

    setLoading(false);
  };

  const content = (
    <div className="auth-container">
      {onClose && <button className="close-btn" onClick={onClose}>✕</button>}
      <h2>Join MindCup</h2>
      <p className="auth-subtitle">Create your account to start your wellness journey</p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label>I am a:</label>
          <div className="role-selector">
            <label className={`role-option ${formData.role === 'user' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="role"
                value="user"
                checked={formData.role === 'user'}
                onChange={handleChange}
              />
              <span>👤 User</span>
            </label>
            <label className={`role-option ${formData.role === 'psychologist' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="role"
                value="psychologist"
                checked={formData.role === 'psychologist'}
                onChange={handleChange}
              />
              <span>🧠 Psychologist</span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        {formData.role === 'psychologist' && (
          <>
            <div className="psychologist-fields">
              <h3>Psychologist Information</h3>

              <div className="form-group">
                <label htmlFor="specialization">Specialization</label>
                <input
                  id="specialization"
                  type="text"
                  name="specialization"
                  placeholder="e.g., Anxiety & Depression"
                  value={formData.specialization}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="tier">Experience Tier</label>
                <select
                  id="tier"
                  name="tier"
                  value={formData.tier}
                  onChange={handleChange}
                >
                  <option value="Student">🎓 Student</option>
                  <option value="Junior">📈 Junior</option>
                  <option value="Senior">⭐ Senior</option>
                  <option value="Expert">🏆 Expert</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea
                  id="bio"
                  name="bio"
                  placeholder="Tell us about your experience..."
                  value={formData.bio}
                  onChange={handleChange}
                  rows="3"
                />
              </div>

              <div className="info-notice">
                <p>⚠️ Psychologist accounts require verification before booking acceptance.</p>
              </div>
            </div>
          </>
        )}

        <button
          type="submit"
          className="auth-submit-btn"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="auth-footer">
        <p>Already have an account?</p>
        <button className="auth-switch-btn" onClick={onSwitchToLogin}>
          Login
        </button>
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
