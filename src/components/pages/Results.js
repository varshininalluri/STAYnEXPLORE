import React from "react";
import { useNavigate } from "react-router-dom";
import "./Results.css";

export default function Results({ searchData, goBack }) {
  const navigate = useNavigate();
  
  if (!searchData) return <h2>No search data found.</h2>;

  const { destination, date, price, stayType } = searchData;

  // Dummy stays (You can expand this later)
  const stays = [
    {
      name: "Beachside Villa",
      location: "Goa",
      price: "₹2400",
      type: "Villa",
      img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&h=300&fit=crop"
    },
    {
      name: "Mountain Retreat",
      location: "Himachal Pradesh",
      price: "₹1800",
      type: "Homestay",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=300&fit=crop"
    },
    {
      name: "Heritage Palace",
      location: "Rajasthan",
      price: "₹3500",
      type: "Heritage Hotel",
      img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop"
    },
    {
      name: "Backwater Houseboat",
      location: "Kerala",
      price: "₹2800",
      type: "Houseboat",
      img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=500&h=300&fit=crop"
    },
    {
      name: "Jungle Lodge",
      location: "Karnataka",
      price: "₹2200",
      type: "Eco-Lodge",
      img: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=500&h=300&fit=crop"
    },
    {
      name: "Riverside Cottage",
      location: "Uttarakhand",
      price: "₹1950",
      type: "Cottage",
      img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&h=300&fit=crop"
    }
  ];

  const filtered = stays.filter((stay) =>
    stay.location.toLowerCase().includes(destination.toLowerCase())
  );

  return (
    <div className="results-container">
      <button className="back-btn" onClick={goBack}>⬅ Back</button>

      <h2>Available Stays in {destination}</h2>
      <p>Date: {date} | Price Range: {price} | Stay Type: {stayType}</p>

      <div className="results-grid">
        {filtered.length === 0 ? (
          <h3>No stays found for this destination.</h3>
        ) : (
          filtered.map((stay, index) => (
            <div className="stay-card" key={index}>
              <img src={stay.img} alt="stay" />
              <h3>{stay.name}</h3>
              <p>{stay.location}</p>
              <p>{stay.type}</p>
              <strong>{stay.price}</strong>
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
                      price: stay.price.replace('₹', ''),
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
          ))
        )}
      </div>
    </div>
  );
}
