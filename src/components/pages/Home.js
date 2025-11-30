import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [loggedUser, setLoggedUser] = useState(null);
  const [searchData, setSearchData] = useState({
    from: "",
    destination: "",
    date: "",
    travelers: "1"
  });

  useEffect(() => {
    const checkUser = () => {
      const user = localStorage.getItem("loggedInUser");
      if (user) {
        try {
          setLoggedUser(JSON.parse(user));
        } catch {
          setLoggedUser({ name: user, role: 'tourist' });
        }
      } else {
        setLoggedUser(null);
      }
    };

    checkUser();
    window.addEventListener('loginUpdate', checkUser);
    
    return () => {
      window.removeEventListener('loginUpdate', checkUser);
    };
  }, []);

  const places = [
    { name: "Goa", text: "Beach Paradise · 2,500+ Stays", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&h=300&fit=crop", rating: "4.8" },
    { name: "Kerala", text: "God's Own Country · 3,200+ Stays", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=500&h=300&fit=crop", rating: "4.9" },
    { name: "Rajasthan", text: "Royal Heritage · 4,100+ Stays", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=500&h=300&fit=crop", rating: "4.7" },
    { name: "Himachal Pradesh", text: "Mountain Paradise · 1,850+ Stays", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop", rating: "4.9" },
    { name: "Karnataka", text: "Diverse Landscapes · 2,650+ Stays", img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=500&h=300&fit=crop", rating: "4.6" },
    { name: "Uttarakhand", text: "Spiritual & Scenic · 1,720+ Stays", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=500&h=300&fit=crop", rating: "4.8" }
  ];

  const offers = [
    { 
      img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop", 
      title: "Flat 30% OFF", 
      desc: "On your first booking with us",
      code: "FIRST30",
      color: "#ff6b6b"
    },
    { 
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop", 
      title: "Weekend Special", 
      desc: "Extra 25% off on weekend stays",
      code: "WEEKEND25",
      color: "#4ecdc4"
    },
    { 
      img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop", 
      title: "Group Booking", 
      desc: "Book for 4+ people, save 40%",
      code: "GROUP40",
      color: "#45b7d1"
    }
  ];

  const handleSearch = () => {
    if (!searchData.destination) {
      alert("Please enter a destination");
      return;
    }
    navigate("/results", { state: searchData });
  };

  const handlePlaceClick = (placeName) => {
    navigate("/homestays", { state: { destination: placeName } });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '70vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '700',
          marginBottom: '1rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
        }}>{loggedUser?.role === 'homestay_host' ? `Welcome Back, ${loggedUser.name}!` : loggedUser?.role === 'local_guide' ? `Hello Guide ${loggedUser.name}!` : 'Discover Your Perfect Stay'}</h1>
        
        <p style={{
          fontSize: '1.3rem',
          marginBottom: '3rem',
          maxWidth: '600px',
          textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
        }}>{loggedUser?.role === 'homestay_host' ? 'Manage your homestay listings, view bookings, and connect with travelers' : loggedUser?.role === 'local_guide' ? 'Manage your tour packages, view bookings, and share your local expertise' : 'From cozy homestays to luxury resorts, find your ideal accommodation for unforgettable experiences'}</p>

        {/* Search Box */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          width: '90%',
          maxWidth: '900px'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '600' }}>From</label>
              <input 
                placeholder="Your Location" 
                value={searchData.from}
                onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '8px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '600' }}>Destination</label>
              <input 
                placeholder="Where to?" 
                value={searchData.destination}
                onChange={(e) => setSearchData({...searchData, destination: e.target.value})}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '8px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '600' }}>Check-in Date</label>
              <input 
                type="date" 
                value={searchData.date}
                onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '8px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '600' }}>Travelers</label>
              <select 
                value={searchData.travelers}
                onChange={(e) => setSearchData({...searchData, travelers: e.target.value})}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '8px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              >
                <option value="1">1 Person</option>
                <option value="2">2 Persons</option>
                <option value="3">3 Persons</option>
                <option value="4">4 Persons</option>
                <option value="5+">5+ Persons</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleSearch}
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '8px'}}>
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            Search Amazing Stays
          </button>
        </div>
      </div>

      {/* Popular Destinations */}
      <div style={{ padding: '4rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            color: '#333',
            marginBottom: '1rem'
          }}>{loggedUser?.role === 'homestay_host' ? 'Your Homestay Dashboard' : loggedUser?.role === 'local_guide' ? 'Your Guide Dashboard' : 'Popular Destinations'}</h2>
          <p style={{ fontSize: '1.1rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
            {loggedUser?.role === 'homestay_host' ? 'Manage your properties, view earnings, and track guest reviews' : loggedUser?.role === 'local_guide' ? 'Manage your tours, view bookings, and connect with travelers' : 'Explore our most loved destinations with thousands of verified stays'}
          </p>
        </div>

        {loggedUser?.role === 'homestay_host' ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Add New Property</h3>
              <p style={{ marginBottom: '1.5rem', opacity: '0.9' }}>List your homestay and start earning</p>
              <button style={{
                background: 'white',
                color: '#667eea',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>+ Add Property</button>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #28a745, #20c997)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>View Bookings</h3>
              <p style={{ marginBottom: '1.5rem', opacity: '0.9' }}>Manage your current reservations</p>
              <button style={{
                background: 'white',
                color: '#28a745',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>View Bookings</button>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Earnings Report</h3>
              <p style={{ marginBottom: '1.5rem', opacity: '0.9' }}>Track your monthly income</p>
              <button style={{
                background: 'white',
                color: '#ff6b6b',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>View Earnings</button>
            </div>
          </div>
        ) : loggedUser?.role === 'local_guide' ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #28a745, #20c997)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Create Tour Package</h3>
              <p style={{ marginBottom: '1.5rem', opacity: '0.9' }}>Design unique local experiences</p>
              <button style={{
                background: 'white',
                color: '#28a745',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>+ Create Tour</button>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Tour Bookings</h3>
              <p style={{ marginBottom: '1.5rem', opacity: '0.9' }}>Manage your tour schedule</p>
              <button style={{
                background: 'white',
                color: '#667eea',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>View Schedule</button>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Guide Profile</h3>
              <p style={{ marginBottom: '1.5rem', opacity: '0.9' }}>Update your expertise & reviews</p>
              <button style={{
                background: 'white',
                color: '#ff6b6b',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>Edit Profile</button>
            </div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {places.map((place) => (
              <div 
                key={place.name}
                onClick={() => handlePlaceClick(place.name)}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                }}
              >
                <div style={{ position: 'relative' }}>
                  <img 
                    src={place.img} 
                    alt={place.name}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(255,255,255,0.9)',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    ⭐ {place.rating}
                  </div>
                </div>
                
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{
                    fontSize: '1.4rem',
                    fontWeight: '600',
                    color: '#333',
                    marginBottom: '0.5rem'
                  }}>{place.name}</h3>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>{place.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Special Offers */}
      <div style={{ background: 'white', padding: '4rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            color: '#333',
            marginBottom: '1rem'
          }}>Special Offers</h2>
          <p style={{ fontSize: '1.1rem', color: '#666' }}>
            Don't miss out on these amazing deals and discounts
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          {offers.map((offer) => (
            <div 
              key={offer.title}
              style={{
                background: `linear-gradient(135deg, ${offer.color}15, ${offer.color}25)`,
                border: `2px solid ${offer.color}30`,
                borderRadius: '16px',
                padding: '2rem',
                textAlign: 'center',
                transition: 'transform 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={{
                width: '60px',
                height: '60px',
                background: offer.color,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                fontSize: '24px'
              }}>🎉</div>
              
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#333',
                marginBottom: '0.5rem'
              }}>{offer.title}</h3>
              
              <p style={{ color: '#666', marginBottom: '1rem' }}>{offer.desc}</p>
              
              <div style={{
                background: offer.color,
                color: 'white',
                padding: '8px 16px',
                borderRadius: '20px',
                display: 'inline-block',
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>
                Code: {offer.code}
              </div>
              
              <br />
              
              <button style={{
                background: offer.color,
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'opacity 0.3s'
              }}
              onMouseOver={(e) => e.target.style.opacity = '0.9'}
              onMouseOut={(e) => e.target.style.opacity = '1'}
              >
                Claim Offer
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '3rem 2rem',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready for Your Next Adventure?</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: '0.9' }}>
          Join thousands of travelers who trust STAYnEXPLORE for their perfect getaway
        </p>
        <button 
          onClick={() => navigate('/homestays')}
          style={{
            background: 'white',
            color: '#667eea',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '25px',
            fontSize: '18px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'transform 0.3s'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          Explore All Stays
        </button>
      </div>
    </div>
  );
}
