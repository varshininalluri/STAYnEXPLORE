import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [method, setMethod] = useState("");

  const loggedInUser = localStorage.getItem("loggedInUser");
  
  if (!loggedInUser) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Please login to access payment</h2>
        <p>You need to be logged in to make a payment.</p>
        <button onClick={() => navigate('/login')} style={{
          padding: '12px 24px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          marginRight: '10px'
        }}>Login</button>
        <button onClick={() => navigate('/')} style={{
          padding: '12px 24px',
          background: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>Go Home</button>
      </div>
    );
  }

  const completePayment = () => {
    navigate("/success", { state });
  };

  return (
    <div className="payment-container">
      <h2>Select Payment Method</h2>

      <div className="payment-options">
        <label>
          <input
            type="radio"
            name="payment"
            onChange={() => setMethod("UPI")}
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            name="payment"
            onChange={() => setMethod("Card")}
          />
          Credit/Debit Card
        </label>

        <label>
          <input
            type="radio"
            name="payment"
            onChange={() => setMethod("COD")}
          />
          Pay at Hotel
        </label>
      </div>

      <button
        disabled={!method}
        onClick={completePayment}
        className="pay-btn"
      >
        Complete Payment
      </button>
    </div>
  );
}
