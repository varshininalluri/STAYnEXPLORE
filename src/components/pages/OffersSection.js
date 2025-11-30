import React, { useState } from "react";
import "./Home.css";

const tabs = ["Hotels", "All Offers", "Flights", "Holidays", "Trains", "Cabs", "Bank Offers"];

const offers = [
  {
    title: "ICICI Bank Credit Card Offer",
    img: "https://i.imgur.com/0Z9mGq5.png",
    text: "40% OFF on Flights & Stays",
  },
  {
    title: "Destination Sale",
    img: "https://i.imgur.com/0Z9mGq5.png",
    text: "Big savings on travel packages",
  },
  {
    title: "Holiday Coupon Deal",
    img: "https://i.imgur.com/0Z9mGq5.png",
    text: "Get special festive discounts",
  },
  {
    title: "Flight Flash Offer",
    img: "https://i.imgur.com/0Z9mGq5.png",
    text: "Lowest fares for limited time",
  },
];

export default function OffersSection() {
  const [active, setActive] = useState("Hotels");

  return (
    <div className="offers-section">

      <div className="offers-header">
        <h2>Offers</h2>

        <div className="tabs">
          {tabs.map((t) => (
            <span
              key={t}
              className={active === t ? "tab active" : "tab"}
              onClick={() => setActive(t)}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="offers-cards">
        {offers.map((o) => (
          <div className="offer-box" key={o.title}>
            <img src={o.img} alt={o.title} />
            <h4>{o.title}</h4>
            <p>{o.text}</p>
            <button>BOOK NOW</button>
          </div>
        ))}
      </div>

    </div>
  );
}
