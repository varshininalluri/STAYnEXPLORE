import React from "react";
import "./Attractions.css";

export default function AttractionsResults({ searchData, goBack }) {
  const attractionsList = [
    {
      name: "Kanaka Durga Temple",
      desc: "One of the most famous temples in Vijayawada.",
      rating: 4.7,
      photo: "https://i.ibb.co/NF80mHq/durga.jpg"
    },
    {
      name: "Prakasam Barrage",
      desc: "Beautiful spot with a long bridge and scenic views.",
      rating: 4.6,
      photo: "https://i.ibb.co/tPz0gN3/barrage.jpg"
    },
    {
      name: "Bhavani Island",
      desc: "Perfect place for boating, nature walks, and relaxation.",
      rating: 4.5,
      photo: "https://i.ibb.co/QfVLGvX/bhavani.jpg"
    }
  ];

  return (
    <div className="attractions-results">
      <button className="back-btn" onClick={goBack}>
        ⬅ Back
      </button>

      <h2 className="results-title">
        Tourist Attractions in {searchData.destination}
      </h2>

      <div className="attractions-grid">
        {attractionsList.map((place, index) => (
          <div key={index} className="attraction-card">
            <img src={place.photo} alt="place" className="attraction-photo" />

            <h3>{place.name}</h3>
            <p>{place.desc}</p>

            <p className="rating">⭐ {place.rating}</p>

            <button className="visit-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}
