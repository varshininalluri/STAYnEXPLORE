import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Results.css";

export default function HomestaysResults() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // If user opened this page directly without selecting anything
  if (!state) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>No data found!</h2>
        <p>Please go back and search again.</p>
      </div>
    );
  }

  const { destination, date, price, type } = state;

  // Mock stays (you can add more)
  const stays = [
    {
      name: "Mountain View Homestay",
      img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&h=300&fit=crop",
      price: 1800,
      location: destination,
      type: "Homestay",
    },
    {
      name: "Heritage Villa",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop",
      price: 2200,
      location: destination,
      type: "Villa",
    },
    {
      name: "Cozy Family Cottage",
      img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&h=300&fit=crop",
      price: 2500,
      location: destination,
      type: "Cottage",
    },
    {
      name: "Lakeside Retreat",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&h=300&fit=crop",
      price: 3200,
      location: destination,
      type: "Resort",
    },
    {
      name: "Traditional Haveli",
      img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop",
      price: 2800,
      location: destination,
      type: "Heritage",
    },
    {
      name: "Eco-Friendly Homestay",
      img: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=500&h=300&fit=crop",
      price: 1950,
      location: destination,
      type: "Eco-Stay",
    }
  ];

  return (
    <div className="results-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2 style={{ marginTop: "10px" }}>
        Available Stays in {destination}
      </h2>

      <p style={{ color: "#555" }}>
        Date: {date} | Price Range: {price} | Stay Type: {type}
      </p>

      <div className="results-grid">
        {stays.map((stay, index) => (
          <div className="result-card" key={index}>
            <img src={stay.img} alt={stay.name} className="result-img" />

            <h3>{stay.name}</h3>
            <p>{stay.location}</p>
            <p>{stay.type}</p>
            <h4>₹{stay.price}</h4>

            <button
              className="book-btn"
              onClick={() => {
                const loggedInUser = localStorage.getItem("loggedInUser");
                if (!loggedInUser) {
                  alert("Please login to book a stay");
                  navigate("/login");
                  return;
                }
                navigate("/booking", {
                  state: {
                    name: stay.name,
                    price: stay.price,
                    location: stay.location,
                    type: stay.type,
                    img: stay.img,
                    date: date,
                  },
                });
              }}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
