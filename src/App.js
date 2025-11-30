import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar.js";

// Pages (ALL inside /components/pages/)
import Home from "./components/pages/Home.js";
import Attractions from "./components/pages/Attractions.js";
import AttractionsResults from "./components/pages/AttractionsResults.js";
import Guides from "./components/pages/Guides.js";
import GuidesResults from "./components/pages/GuidesResults.js";
import Homestays from "./components/pages/Homestays.js";
import HomestaysResults from "./components/pages/HomestaysResults.js";
import PopularDestinations from "./components/pages/PopularDestinations.js";
import Booking from "./components/pages/Booking.js";
import Payment from "./components/pages/Payment.js";
import Results from "./components/pages/Results.js";
import Login from "./components/pages/Login.js";
import Signup from "./components/pages/Signup.js";
import Success from "./components/pages/Success.js";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Attractions */}
        <Route path="/attractions" element={<Attractions />} />
        <Route path="/attractions-results" element={<AttractionsResults />} />

        {/* Homestays */}
        <Route path="/homestays" element={<Homestays />} />
        <Route path="/homestays-results" element={<HomestaysResults />} />

        {/* Guides */}
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides-results" element={<GuidesResults />} />

        {/* Popular Destinations */}
        <Route path="/popular" element={<PopularDestinations />} />

        {/* Main Results */}
        <Route path="/results" element={<Results />} />

        {/* Booking Flow */}
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* 404 Catch-all */}
        <Route path="*" element={<div style={{padding: "20px", textAlign: "center"}}><h2>Page Not Found</h2><p>The page you're looking for doesn't exist.</p></div>} />
      </Routes>
    </Router>
  );
}

export default App;
