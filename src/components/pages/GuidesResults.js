import React from "react";
import { useNavigate } from "react-router-dom";
import "./Guides.css";

export default function GuidesResults({ searchData, goBack }) {
  const navigate = useNavigate();
  const guidesList = [
    {
      name: "Ramesh Verma",
      experience: "12 years",
      rating: 4.8,
      reviews: 320,
      photo: "https://i.ibb.co/4f9k8H3/guide1.jpg"
    },
    {
      name: "Anjali Sharma",
      experience: "8 years",
      rating: 4.7,
      reviews: 275,
      photo: "https://i.ibb.co/9gRtLW7/guide2.jpg"
    },
    {
      name: "Suresh Kumar",
      experience: "10 years",
      rating: 4.6,
      reviews: 198,
      photo: "https://i.ibb.co/MgJCDxY/guide3.jpg"
    }
  ];

  return (
    <div className="guides-results">

      <button className="back-btn" onClick={goBack}>
        ⬅ Back
      </button>

      <h2 className="results-title">
        Guides available in {searchData.destination} on {searchData.date}
      </h2>

      <div className="guides-grid">
        {guidesList.map((g, index) => (
          <div key={index} className="guide-card">
            <img src={g.photo} alt="guide" className="guide-photo" />

            <h3>{g.name}</h3>
            <p>Experience: {g.experience}</p>

            <p className="rating">
              ⭐ {g.rating} ({g.reviews} reviews)
            </p>

            <button 
              className="book-btn"
              onClick={() => {
                const loggedInUser = localStorage.getItem("loggedInUser");
                if (!loggedInUser) {
                  alert("Please login to book a guide");
                  navigate("/login");
                  return;
                }
                // Navigate to guide booking page (you can create this later)
                alert(`Booking ${g.name} as your guide!`);
              }}
            >
              Book Guide
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
