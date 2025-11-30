import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GuidesResults from "./GuidesResults";

export default function Guides() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("half-day");
  const [groupSize, setGroupSize] = useState("1-4");
  const [language, setLanguage] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [searchData, setSearchData] = useState(null);

  const handleSearch = () => {
    if (!destination || !date) {
      alert("Please fill required fields (destination and date)");
      return;
    }
    setSearchData({ destination, date, duration, groupSize, language, specialty });
    setShowResults(true);
  };

  const guideSpecialties = [
    { 
      name: "Heritage & Culture", 
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="#8B4513"><path d="M17 1H7L2 6v15h20V6l-5-5zm0 2.5L19.5 6H17V3.5zM7 3.5V6H4.5L7 3.5zM20 20H4V7h16v13z"/></svg>, 
      desc: "Historical sites and cultural experiences" 
    },
    { 
      name: "Adventure & Trekking", 
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="#228B22"><path d="M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22c0 0-8.99-12-9-12z"/></svg>, 
      desc: "Mountain trails and adventure sports" 
    },
    { 
      name: "Wildlife & Nature", 
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="#32CD32"><path d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2zm0 18c4.411 0 8-3.589 8-8s-3.589-8-8-8-8 3.589-8 8 3.589 8 8 8z"/></svg>, 
      desc: "National parks and wildlife sanctuaries" 
    },
    { 
      name: "Food & Local Cuisine", 
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="#FF6347"><path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/></svg>, 
      desc: "Culinary tours and local food experiences" 
    }
  ];

  if (showResults) {
    return <GuidesResults searchData={searchData} goBack={() => setShowResults(false)} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=1920&h=600&fit=crop")',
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
        
        <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Discover with Local Guides</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', opacity: '0.9' }}>Connect with experienced local guides for authentic cultural experiences</p>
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
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333', fontSize: '1.8rem' }}>Find Your Perfect Guide</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Destination *</label>
              <input
                type="text"
                placeholder="Where do you want to explore?"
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
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Tour Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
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
                <option value="half-day">Half Day (4 hours)</option>
                <option value="full-day">Full Day (8 hours)</option>
                <option value="multi-day">Multi-day Tour</option>
                <option value="custom">Custom Duration</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Group Size</label>
              <select
                value={groupSize}
                onChange={(e) => setGroupSize(e.target.value)}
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
                <option value="1-4">1-4 People</option>
                <option value="5-10">5-10 People</option>
                <option value="11-20">11-20 People</option>
                <option value="20+">20+ People</option>
              </select>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Preferred Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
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
                <option value="">Any Language</option>
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
                <option value="local">Local Language</option>
                <option value="multiple">Multiple Languages</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Specialty</label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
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
                <option value="">All Specialties</option>
                <option value="heritage">Heritage & Culture</option>
                <option value="adventure">Adventure & Trekking</option>
                <option value="wildlife">Wildlife & Nature</option>
                <option value="food">Food & Cuisine</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={handleSearch}
            style={{
              width: '100%',
              padding: '18px',
              background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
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
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            Find Local Guides
          </button>
        </div>
      </div>

      {/* Guide Specialties */}
      <div style={{ padding: '2rem', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: '#333' }}>Guide Specialties</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {guideSpecialties.map((spec, index) => (
              <div
                key={index}
                onClick={() => setSpecialty(spec.name.toLowerCase().split(' ')[0])}
                style={{
                  background: 'white',
                  borderRadius: '15px',
                  padding: '2rem',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'transform 0.3s',
                  textAlign: 'center',
                  border: '2px solid transparent'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = '#28a745';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                <div style={{ marginBottom: '1rem' }}>{spec.icon}</div>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#333', fontSize: '1.2rem' }}>{spec.name}</h4>
                <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
