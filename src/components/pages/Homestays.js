import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Results from "./Results";

export default function Homestays() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [priceRange, setPriceRange] = useState("");
  const [stayType, setStayType] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [searchData, setSearchData] = useState(null);

  const handleSearch = () => {
    if (!destination || !checkIn || !checkOut) {
      alert("Please fill required fields (destination and dates)");
      return;
    }
    setSearchData({ destination, checkIn, checkOut, guests, priceRange, stayType });
    setShowResults(true);
  };

  const popularDestinations = [
    { name: "Goa", stays: "2,500+", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&h=200&fit=crop" },
    { name: "Kerala", stays: "1,800+", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=300&h=200&fit=crop" },
    { name: "Himachal Pradesh", stays: "1,200+", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop" },
    { name: "Rajasthan", stays: "2,100+", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=300&h=200&fit=crop" }
  ];

  if (showResults) {
    return <Results searchData={searchData} goBack={() => setShowResults(false)} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=600&fit=crop")',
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
        
        <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Find Your Perfect Homestay</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', opacity: '0.9' }}>Discover authentic local experiences with verified homestays across India</p>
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
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333', fontSize: '1.8rem' }}>Search Homestays</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Destination *</label>
              <input
                type="text"
                placeholder="Where do you want to stay?"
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
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Check-in *</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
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
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Check-out *</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn || new Date().toISOString().split('T')[0]}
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
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Guests</label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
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
                {[1,2,3,4,5,6,7,8].map(num => (
                  <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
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
                <option value="">Any Price</option>
                <option value="budget">₹500 - ₹1,500 (Budget)</option>
                <option value="mid">₹1,500 - ₹3,000 (Mid-range)</option>
                <option value="luxury">₹3,000+ (Luxury)</option>
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Stay Type</label>
              <select
                value={stayType}
                onChange={(e) => setStayType(e.target.value)}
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
                <option value="">All Types</option>
                <option value="homestay">Homestay</option>
                <option value="villa">Villa</option>
                <option value="cottage">Cottage</option>
                <option value="heritage">Heritage</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={handleSearch}
            style={{
              width: '100%',
              padding: '18px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            Search Homestays
          </button>
        </div>
      </div>

      {/* Popular Destinations */}
      <div style={{ padding: '2rem', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', color: '#333' }}>Popular Homestay Destinations</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {popularDestinations.map((dest, index) => (
              <div
                key={index}
                onClick={() => setDestination(dest.name)}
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
                <img src={dest.img} alt={dest.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                <div style={{ padding: '1rem' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{dest.name}</h4>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{dest.stays} homestays available</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
