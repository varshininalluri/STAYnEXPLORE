import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AttractionsResults from "./AttractionsResults";

export default function Attractions() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [duration, setDuration] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [searchData, setSearchData] = useState(null);

  const handleSearch = () => {
    if (!destination) {
      alert("Please enter a destination");
      return;
    }
    setSearchData({ destination, category, visitDate, duration });
    setShowResults(true);
  };

  const attractionCategories = [
    { 
      name: "Historical Sites", 
      icon: <svg width="35" height="35" viewBox="0 0 24 24" fill="#8B4513"><path d="M17 1H7L2 6v15h20V6l-5-5zm0 2.5L19.5 6H17V3.5zM7 3.5V6H4.5L7 3.5zM20 20H4V7h16v13z"/></svg>, 
      desc: "Forts, palaces, and ancient monuments" 
    },
    { 
      name: "Religious Places", 
      icon: <svg width="35" height="35" viewBox="0 0 24 24" fill="#DAA520"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>, 
      desc: "Temples, churches, and spiritual sites" 
    },
    { 
      name: "Natural Wonders", 
      icon: <svg width="35" height="35" viewBox="0 0 24 24" fill="#228B22"><path d="M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22c0 0-8.99-12-9-12z"/></svg>, 
      desc: "Waterfalls, lakes, and scenic viewpoints" 
    },
    { 
      name: "Adventure Sports", 
      icon: <svg width="35" height="35" viewBox="0 0 24 24" fill="#FF4500"><path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L9 8.3c-.2.1-.3.3-.2.6z"/></svg>, 
      desc: "Trekking, rafting, and outdoor activities" 
    },
    { 
      name: "Museums & Art", 
      icon: <svg width="35" height="35" viewBox="0 0 24 24" fill="#9932CC"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>, 
      desc: "Museums, galleries, and cultural centers" 
    },
    { 
      name: "Wildlife Parks", 
      icon: <svg width="35" height="35" viewBox="0 0 24 24" fill="#32CD32"><path d="M4.5 14.5c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm2.5-4c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm5 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm3.5 4c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z"/></svg>, 
      desc: "National parks and wildlife sanctuaries" 
    }
  ];

  const popularAttractions = [
    { name: "Taj Mahal, Agra", type: "Historical", img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop" },
    { name: "Kerala Backwaters", type: "Natural", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=300&h=200&fit=crop" },
    { name: "Jaipur City Palace", type: "Heritage", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=300&h=200&fit=crop" },
    { name: "Goa Beaches", type: "Coastal", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&h=200&fit=crop" }
  ];

  if (showResults) {
    return <AttractionsResults searchData={searchData} goBack={() => setShowResults(false)} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1920&h=600&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center',
        position: 'relative'
      }}>
        <button 
          onClick={() => navigate(-1)}
          style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            border: 'none',
            padding: '12px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600'
          }}
        >
          ← Back
        </button>
        
        <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Explore Tourist Attractions</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', opacity: '0.9' }}>Discover India's incredible heritage, natural beauty, and cultural treasures</p>
      </div>

      {/* Search Section */}
      <div style={{ padding: '3rem 2rem' }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          background: 'white',
          borderRadius: '20px',
          padding: '2.5rem',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          marginTop: '-100px',
          position: 'relative',
          zIndex: 10
        }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333', fontSize: '1.8rem' }}>Find Amazing Attractions</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Destination *</label>
              <input
                type="text"
                placeholder="Enter city, state, or attraction name"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                style={{
                  width: '100%',
                  padding: '15px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '10px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  width: '100%',
                  padding: '15px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '10px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box',
                  background: 'white'
                }}
              >
                <option value="">All Categories</option>
                <option value="historical">Historical Sites</option>
                <option value="religious">Religious Places</option>
                <option value="natural">Natural Wonders</option>
                <option value="adventure">Adventure Sports</option>
                <option value="cultural">Museums & Art</option>
                <option value="wildlife">Wildlife Parks</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Visit Date</label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                style={{
                  width: '100%',
                  padding: '15px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '10px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Duration</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                style={{
                  width: '100%',
                  padding: '15px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '10px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box',
                  background: 'white'
                }}
              >
                <option value="">Any Duration</option>
                <option value="2-4">2-4 Hours</option>
                <option value="half-day">Half Day</option>
                <option value="full-day">Full Day</option>
                <option value="multi-day">Multi-day Trip</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={handleSearch}
            style={{
              width: '100%',
              padding: '18px',
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'transform 0.3s',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '8px'}}>
              <path d="M14 6V4h-4v2h4zM4 8v11h16V8H4zm16-2c1.11 0 2 .89 2 2v11c0 1.11-.89 2-2 2H4c-1.11 0-2-.89-2-2V8c0-1.11.89-2 2-2h16z"/>
            </svg>
            Explore Attractions
          </button>
        </div>
      </div>

      {/* Attraction Categories */}
      <div style={{ padding: '2rem', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: '#333' }}>Attraction Categories</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            {attractionCategories.map((cat, index) => (
              <div
                key={index}
                onClick={() => setCategory(cat.name.toLowerCase().split(' ')[0])}
                style={{
                  background: 'white',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'transform 0.3s',
                  textAlign: 'center',
                  border: '2px solid transparent'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = '#ff6b6b';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                <div style={{ marginBottom: '1rem' }}>{cat.icon}</div>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#333', fontSize: '1rem' }}>{cat.name}</h4>
                <p style={{ margin: 0, color: '#666', fontSize: '0.8rem' }}>{cat.desc}</p>
              </div>
            ))}
          </div>
          
          <h3 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: '#333' }}>Popular Attractions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {popularAttractions.map((attraction, index) => (
              <div
                key={index}
                onClick={() => setDestination(attraction.name)}
                style={{
                  background: 'white',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'transform 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <img src={attraction.img} alt={attraction.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                <div style={{ padding: '1rem' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{attraction.name}</h4>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{attraction.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
