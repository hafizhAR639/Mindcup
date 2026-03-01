import React from 'react';
import '../styles/WhyTrustUs.css';

export default function WhyTrustUs({ onClose }) {
  if (!onClose) {
    return (
      <main className="page-main">
        <div className="page-card">
          <div className="trust-container">
            <h1>Why Choose MindCup?</h1>
            <p className="trust-intro">
              MindCup is built for affordable wellness conversations with a primary focus on Student and Junior psychologists.
            </p>

            <div className="trust-category">
              <h2 className="category-title">For Users</h2>

              <section className="trust-section">
                <h3>Affordable Start</h3>
                <div className="trust-cards">
                  <div className="trust-card">
                    <h4>Student Tier ($22-$25)</h4>
                    <p>Supervised support for stress, burnout, and first-time mental wellness sessions.</p>
                  </div>
                  <div className="trust-card">
                    <h4>Junior Tier ($50-$55)</h4>
                    <p>Balanced option for users who need a bit more experience at a still-accessible price.</p>
                  </div>
                </div>
              </section>

              <section className="trust-section">
                <h3>Private, Comfortable Conversations</h3>
                <ul className="trust-list">
                  <li>Partner cafes provide private or semi-private consultation spaces</li>
                  <li>Conversation confidentiality follows professional ethics</li>
                  <li>A less clinical environment helps first-time users open up</li>
                </ul>
              </section>

              <section className="trust-section">
                <h3>Realistic Scope</h3>
                <p>MindCup works best for everyday challenges: stress, burnout, relationship concerns, and self-growth.</p>
                <p className="trust-note">
                  <strong>Not for:</strong> clinical diagnosis, medication management, or emergency mental health intervention.
                </p>
              </section>
            </div>

            <div className="trust-category">
              <h2 className="category-title">For Psychologists</h2>

              <section className="trust-section">
                <h3>Built for Student & Junior Growth</h3>
                <ul className="trust-list">
                  <li>Build client-facing experience with lower entry barriers</li>
                  <li>Practice in a supervised and low-pressure setting</li>
                  <li>Grow portfolio without expensive office overhead</li>
                  <li>Set flexible availability for side-income or practice growth</li>
                </ul>
              </section>

              <section className="trust-section">
                <h3>Clear Positioning</h3>
                <p>
                  MindCup is not trying to replace clinical institutions. It is a practical bridge for early-career psychologists and users who need accessible wellness support.
                </p>
              </section>
            </div>

            <section className="trust-section trust-cta">
              <h2>Is MindCup Right for You?</h2>
              <p>
                <strong>For Users:</strong> Good fit if you want affordable, low-pressure support for everyday mental wellness.
                <br />
                <strong>For Psychologists:</strong> Great fit if you are Student/Junior and building practical experience.
              </p>
              <p className="cta-disclaimer">
                MindCup focuses on <strong>wellness conversations</strong>, not clinical treatment.
              </p>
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
        <div className="trust-container">
          <h1>Why Choose MindCup?</h1>
          <p className="trust-intro">
            MindCup is built for affordable wellness conversations with a primary focus on Student and Junior psychologists.
          </p>

          <div className="trust-category">
            <h2 className="category-title">For Users</h2>

            <section className="trust-section">
              <h3>Affordable Start</h3>
              <div className="trust-cards">
                <div className="trust-card">
                  <h4>Student Tier ($22-$25)</h4>
                  <p>Supervised support for stress, burnout, and first-time mental wellness sessions.</p>
                </div>
                <div className="trust-card">
                  <h4>Junior Tier ($50-$55)</h4>
                  <p>Balanced option for users who need a bit more experience at a still-accessible price.</p>
                </div>
              </div>
            </section>

            <section className="trust-section">
              <h3>Private, Comfortable Conversations</h3>
              <ul className="trust-list">
                <li>Partner cafes provide private or semi-private consultation spaces</li>
                <li>Conversation confidentiality follows professional ethics</li>
                <li>A less clinical environment helps first-time users open up</li>
              </ul>
            </section>

            <section className="trust-section">
              <h3>Realistic Scope</h3>
              <p>MindCup works best for everyday challenges: stress, burnout, relationship concerns, and self-growth.</p>
              <p className="trust-note">
                <strong>Not for:</strong> clinical diagnosis, medication management, or emergency mental health intervention.
              </p>
            </section>
          </div>

          <div className="trust-category">
            <h2 className="category-title">For Psychologists</h2>

            <section className="trust-section">
              <h3>Built for Student & Junior Growth</h3>
              <ul className="trust-list">
                <li>Build client-facing experience with lower entry barriers</li>
                <li>Practice in a supervised and low-pressure setting</li>
                <li>Grow portfolio without expensive office overhead</li>
                <li>Set flexible availability for side-income or practice growth</li>
              </ul>
            </section>

            <section className="trust-section">
              <h3>Clear Positioning</h3>
              <p>
                MindCup is not trying to replace clinical institutions. It is a practical bridge for early-career psychologists and users who need accessible wellness support.
              </p>
            </section>
          </div>

          <section className="trust-section trust-cta">
            <h2>Is MindCup Right for You?</h2>
            <p>
              <strong>For Users:</strong> Good fit if you want affordable, low-pressure support for everyday mental wellness.
              <br />
              <strong>For Psychologists:</strong> Great fit if you are Student/Junior and building practical experience.
            </p>
            <p className="cta-disclaimer">
              MindCup focuses on <strong>wellness conversations</strong>, not clinical treatment.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
