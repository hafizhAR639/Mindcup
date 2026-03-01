import React from 'react';
import '../styles/FAQ.css';

export default function FAQ() {
  return (
    <main className="page-main">
      <div className="page-card">
        <div className="faq-container">
          <h1>Frequently Asked Questions</h1>

          <section className="faq-section">
            <h2>What is MindCup?</h2>
            <p>
              MindCup is a wellness platform that connects users with student and junior psychologists for affordable conversations in comfortable cafe settings.
            </p>
          </section>

          <section className="faq-section">
            <h2>Is this clinical therapy?</h2>
            <p>
              No. MindCup focuses on wellness conversations for everyday challenges such as stress, burnout, relationship concerns, and self-growth.
            </p>
          </section>

          <section className="faq-section">
            <h2>Who should not use MindCup?</h2>
            <p>
              If you need emergency support, medication management, or clinical psychiatric treatment, please contact licensed clinical providers or emergency services.
            </p>
          </section>

          <section className="faq-section">
            <h2>How does booking work?</h2>
            <p>
              Choose your topic, select a psychologist, pick a cafe, and complete checkout. The app then generates a coffee voucher code for your session.
            </p>
          </section>

          <section className="faq-section">
            <h2>Are my notes private?</h2>
            <p>
              Session notes are encrypted in the backend before being stored, and only used for your consultation context.
            </p>
          </section>

          <section className="faq-section">
            <h2>Can psychologists join MindCup?</h2>
            <p>
              Yes. Psychologists can register, provide specialization details, and go through verification before accepting bookings.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
