import React from 'react';
import '../styles/CafeSelection.css';

export default function CafeSelection({
  cafes,
  onSelectCafe,
  onPrevious,
}) {
  return (
    <div className="cafe-container fade-in">
      <h2>Choose your consultation space</h2>
      <p className="subtitle">Select a cafe where you'll feel most comfortable</p>

      <div className="cafes-grid">
        {cafes.map((cafe) => (
          <div key={cafe.id} className="cafe-card hover-scale">
            <h3>{cafe.name}</h3>
            <p className="location">📍 {cafe.location}</p>

            <div className="privacy-badge">
              <span className="privacy-label">🔒 {cafe.privacy}</span>
              <span className="privacy-level">{cafe.privacyLevel}</span>
            </div>

            {cafe.description && (
              <p className="cafe-description">{cafe.description}</p>
            )}

            <div className="quietness-meter">
              <label>Quietness Level</label>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${cafe.quietness}%` }}
                ></div>
              </div>
              <span className="quietness-value">{cafe.quietness}%</span>
            </div>

            <div className="price-section">
              <span className="price">${cafe.price}</span>
              <span className="latte-text">Latte</span>
            </div>

            <button
              className="select-btn"
              onClick={() => onSelectCafe(cafe)}
            >
              Select
            </button>
          </div>
        ))}
      </div>

      <button className="back-btn" onClick={onPrevious}>
        ← Back
      </button>
    </div>
  );
}
