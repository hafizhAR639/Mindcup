import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/Checkout.css';

export default function Checkout({
  psychologist,
  cafe,
  onPrevious,
  onReset,
  apiUrl,
}) {
  const { user, token, isAuthenticated } = useAuth();
  const [userName, setUserName] = useState(user?.name || '');
  const [sessionNotes, setSessionNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [voucherCode, setVoucherCode] = useState(null);

  const totalPrice = psychologist.price + cafe.price;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!isAuthenticated()) {
      alert('Please login to complete booking');
      return;
    }
    
    if (!userName.trim()) {
      alert('Please enter your name');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${apiUrl}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          psychologistId: psychologist.id,
          cafeId: cafe.id,
          userName,
          sessionNotes: sessionNotes.trim() || null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setVoucherCode(data.data.coffeeVoucherCode);
        setBookingSuccess(true);
      } else {
        alert('Booking failed: ' + data.message);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Error creating booking');
    } finally {
      setLoading(false);
    }
  };

  if (bookingSuccess) {
    return (
      <div className="checkout-container fade-in success-state">
        <div className="success-message">
          <h2>🎉 Booking Confirmed!</h2>
          <p>Your mental health journey starts now.</p>

          <div className="voucher-card">
            <h3>Your Coffee Voucher Code:</h3>
            <p className="voucher-code">{voucherCode}</p>
            <p className="voucher-hint">Save this for your latte!</p>
          </div>

          <div className="booking-summary">
            <h3>Booking Summary</h3>
            <p><strong>Psychologist:</strong> {psychologist.name}</p>
            <p><strong>Cafe:</strong> {cafe.name}</p>
            <p><strong>Name:</strong> {userName}</p>
            <p><strong>Total:</strong> ${totalPrice}</p>
          </div>

          <button className="reset-btn" onClick={onReset}>
            ← New Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container fade-in">
      <h2>Finalize Your Booking</h2>

      <div className="checkout-summary">
        <div className="summary-item">
          <span>Consultation with {psychologist.name}</span>
          <span className="price">${psychologist.price}</span>
        </div>
        <div className="summary-item">
          <span>Latte at {cafe.name}</span>
          <span className="price">${cafe.price}</span>
        </div>
        <div className="summary-total">
          <span>Total</span>
          <span className="total-price">${totalPrice}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="form-group">
          <label htmlFor="userName">Your Name *</label>
          <input
            id="userName"
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
                <div className="checkout-disclaimer">
                  <p className="disclaimer-title">
                    <strong>By completing this booking, you acknowledge:</strong>
                  </p>
                  <ul className="disclaimer-list">
                    <li>This is a <strong>wellness consultation</strong>, not clinical therapy</li>
                    <li>For medical emergencies or crisis situations, contact emergency services</li>
                    <li>Session notes are for reference only—no medical diagnosis will be provided</li>
                    <li>Your conversation is confidential per professional ethics standards</li>
                  </ul>
                </div>

        </div>

        <div className="form-group">
          <label htmlFor="sessionNotes">Session Notes (Optional)</label>
          <textarea
            id="sessionNotes"
            placeholder="Add any notes for your session (will be encrypted)"
            value={sessionNotes}
            onChange={(e) => setSessionNotes(e.target.value)}
            rows="4"
          />
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Complete Booking'}
        </button>
      </form>

      <button className="back-btn" onClick={onPrevious}>
        ← Back
      </button>
    </div>
  );
}
