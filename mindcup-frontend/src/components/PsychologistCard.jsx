import React, { useState } from 'react';
import '../styles/PsychologistCard.css';

export default function PsychologistCard({
  topic,
  psychologists,
  onSelectPsychologist,
  onPrevious,
}) {
  const filteredPsychologists = psychologists.filter((p) => p.topic === topic);

  return (
    <div className="psychologist-container fade-in">
      <h2>Meet your psychologist for {topic}</h2>
      <p className="subtitle">Choose the vibe that feels right for you</p>

      <div className="psychologists-grid">
        {filteredPsychologists.map((psychologist) => (
          <div key={psychologist.id} className="psychologist-card hover-scale">
            <div className="card-header">
              <h3>{psychologist.name}</h3>
              <span className="tier-badge">{psychologist.tier}</span>
            </div>

            <div className="experience-info">
              <span className="experience">{psychologist.experience}</span>
            </div>

            <div className="vibe-tags">
              {psychologist.vibe.map((tag, idx) => (
                <span key={idx} className="vibe-tag">
                  {tag}
                </span>
              ))}
            </div>

            {psychologist.bio && (
              <p className="bio-text">{psychologist.bio}</p>
            )}

            <div className="price-section">
              <span className="price">${psychologist.price}</span>
              <span className="consultation-text">Consultation</span>
            </div>

            <button
              className="select-btn"
              onClick={() => onSelectPsychologist(psychologist)}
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
