import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Success() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>No booking data found!</h2>
        <button onClick={() => navigate("/")} className="home-btn">
          Go Home
        </button>
      </div>
    );
  }

  const { stay, formData } = state;

  return (
    <div className="success-container" style={{ padding: "20px", textAlign: "center" }}>
      <h1>🎉 Booking Confirmed!</h1>
      
      <div className="booking-details" style={{ margin: "20px 0", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
        <h3>Booking Details</h3>
        <p><strong>Stay:</strong> {stay?.name}</p>
        <p><strong>Location:</strong> {stay?.location}</p>
        <p><strong>Price:</strong> ₹{stay?.price}</p>
        <p><strong>Guest Name:</strong> {formData?.name}</p>
        <p><strong>Mobile:</strong> {formData?.mobile}</p>
        <p><strong>Guests:</strong> {formData?.guests}</p>
        <p><strong>Days:</strong> {formData?.days}</p>
        <p><strong>Total Amount:</strong> ₹{stay?.price * formData?.days}</p>
      </div>

      <p>Thank you for booking with STAYnEXPLORE!</p>
      <p>You will receive a confirmation email shortly.</p>

      <button 
        onClick={() => navigate("/")} 
        className="home-btn"
        style={{ padding: "10px 20px", marginTop: "20px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
      >
        Back to Home
      </button>
    </div>
  );
}