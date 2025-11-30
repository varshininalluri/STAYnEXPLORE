import React from "react";
import "./Home.css";

const popularPlaces = [
  {
    name: "Goa",
    img: "https://plus.unsplash.com/premium_photo-1697729701846-e34563b06d47?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Mumbai",
    img: "https://i.imgur.com/kW6g7We.png",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Delhi",
    img: "https://www.shutterstock.com/image-photo/india-gate-sunset-rajpath-landmark-600nw-2546572171.jpg",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Mukteshwar",
    img: "https://www.nainitalcorbetttourism.com/images/mukteshwar-tourism/mukteshwar-snowfall.jpg",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Gokarna",
    img: "https://i.imgur.com/kW6g7We.png",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Coonoor",
    img: "https://i.imgur.com/kW6g7We.png",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Kasol",
    img: "https://i.imgur.com/kW6g7We.png",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Malvan",
    img: "https://i.imgur.com/kW6g7We.png",
    sub: "Homestays · Villas & Apts",
  },
  {
    name: "Jibhi",
    img: "https://i.imgur.com/kW6g7We.png",
    sub: "Homestays · Villas & Apts",
  },
];

export default function PopularDestinations() {
  return (
    <div className="popular-section">
      <h2>Popular Places</h2>

      <div className="places-grid">
        {popularPlaces.map((p) => (
          <div className="place-card" key={p.name}>
            <img src={p.img} alt={p.name} />
            <div>
              <h4>{p.name}</h4>
              <p>{p.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
