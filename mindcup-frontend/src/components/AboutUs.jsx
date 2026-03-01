import React from 'react';
import '../styles/AboutUs.css';

export default function AboutUs({ onClose }) {
  if (!onClose) {
    return (
      <main className="page-main">
        <div className="page-card">
          <div className="about-container">
            <h1>About MindCup</h1>

            <section className="about-section">
              <h2>Our Mission</h2>
              <p>
                MindCup is a <strong>practice platform for emerging psychologists</strong> and an <strong>affordable entry point for Gen Z</strong> seeking mental wellness support.
                We focus on casual consultation for everyday challenges in comfortable cafe settings.
              </p>
              <p className="mission-note">
                <strong>Important:</strong> MindCup is not a replacement for clinical therapy, emergency intervention, or medication treatment.
              </p>
            </section>

            <section className="about-section">
              <h2>Who We Serve</h2>
              <div className="ethics-grid">
                <div className="ethics-card">
                  <h3>Student & Junior Psychologists</h3>
                  <p>Build portfolio, gain supervised real-world practice, and grow client confidence with lower overhead.</p>
                </div>
                <div className="ethics-card">
                  <h3>Budget-Conscious Users</h3>
                  <p>Access support starting from $22 for stress, burnout, relationships, and personal growth conversations.</p>
                </div>
                <div className="ethics-card">
                  <h3>First-Time Seekers</h3>
                  <p>Start in a less intimidating environment before deciding whether you need advanced clinical care.</p>
                </div>
              </div>
            </section>

            <section className="about-section">
              <h2>What We’re Not</h2>
              <div className="disclaimer-box">
                <p><strong>MindCup is not intended for:</strong></p>
                <ul>
                  <li>Severe clinical psychiatric cases</li>
                  <li>Crisis intervention or emergency support</li>
                  <li>Medication prescription and management</li>
                  <li>Insurance-based medical treatment pathways</li>
                </ul>
                <p className="disclaimer-note">For these needs, users should consult licensed clinical providers or emergency services.</p>
              </div>
            </section>

            <section className="about-section">
              <h2>Pricing Tiers</h2>
              <div className="tiers-grid">
                <div className="tier-detail">
                  <h4>Student</h4>
                  <p>Supervised, affordable, good for first-time wellness sessions. $22-$25</p>
                </div>
                <div className="tier-detail">
                  <h4>Junior</h4>
                  <p>1-3 years experience, balanced cost and quality for regular support. $50-$55</p>
                </div>
                <div className="tier-detail">
                  <h4>Senior</h4>
                  <p>5-10 years experience, available for users wanting deeper expertise. $70-$75</p>
                </div>
                <div className="tier-detail">
                  <h4>Expert</h4>
                  <p>10+ years experience, for specialized guidance when needed. $95-$100</p>
                </div>
              </div>
              <p className="tier-note"><strong>Primary focus remains Student and Junior tiers.</strong></p>
            </section>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="about-container">
          <h1>About MindCup</h1>

          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              MindCup is a <strong>practice platform for emerging psychologists</strong> and an <strong>affordable entry point for Gen Z</strong> seeking mental wellness support.
              We focus on casual consultation for everyday challenges in comfortable cafe settings.
            </p>
            <p className="mission-note">
              <strong>Important:</strong> MindCup is not a replacement for clinical therapy, emergency intervention, or medication treatment.
            </p>
          </section>

          <section className="about-section">
            <h2>Who We Serve</h2>
            <div className="ethics-grid">
              <div className="ethics-card">
                <h3>Student & Junior Psychologists</h3>
                <p>Build portfolio, gain supervised real-world practice, and grow client confidence with lower overhead.</p>
              </div>
              <div className="ethics-card">
                <h3>Budget-Conscious Users</h3>
                <p>Access support starting from $22 for stress, burnout, relationships, and personal growth conversations.</p>
              </div>
              <div className="ethics-card">
                <h3>First-Time Seekers</h3>
                <p>Start in a less intimidating environment before deciding whether you need advanced clinical care.</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>What We’re Not</h2>
            <div className="disclaimer-box">
              <p><strong>MindCup is not intended for:</strong></p>
              <ul>
                <li>Severe clinical psychiatric cases</li>
                <li>Crisis intervention or emergency support</li>
                <li>Medication prescription and management</li>
                <li>Insurance-based medical treatment pathways</li>
              </ul>
              <p className="disclaimer-note">For these needs, users should consult licensed clinical providers or emergency services.</p>
            </div>
          </section>

          <section className="about-section">
            <h2>Pricing Tiers</h2>
            <div className="tiers-grid">
              <div className="tier-detail">
                <h4>Student</h4>
                <p>Supervised, affordable, good for first-time wellness sessions. $22-$25</p>
              </div>
              <div className="tier-detail">
                <h4>Junior</h4>
                <p>1-3 years experience, balanced cost and quality for regular support. $50-$55</p>
              </div>
              <div className="tier-detail">
                <h4>Senior</h4>
                <p>5-10 years experience, available for users wanting deeper expertise. $70-$75</p>
              </div>
              <div className="tier-detail">
                <h4>Expert</h4>
                <p>10+ years experience, for specialized guidance when needed. $95-$100</p>
              </div>
            </div>
            <p className="tier-note"><strong>Primary focus remains Student and Junior tiers.</strong></p>
          </section>
        </div>
      </div>
    </div>
  );
}
