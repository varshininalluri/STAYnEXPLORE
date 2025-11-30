import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Booking() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const stay = state;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    guests: "1",
    days: "1",
    checkIn: "",
    checkOut: "",
    specialRequests: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.mobile.trim()) newErrors.mobile = "Mobile number is required";
    if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = "Mobile number must be 10 digits";
    if (!formData.checkIn) newErrors.checkIn = "Check-in date is required";
    if (!formData.checkOut) newErrors.checkOut = "Check-out date is required";
    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      newErrors.checkOut = "Check-out must be after check-in";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);
    setTimeout(() => {
      navigate("/payment", { state: { stay, formData } });
    }, 1000);
  };

  const calculateTotal = () => {
    const basePrice = stay?.price || 0;
    const days = parseInt(formData.days) || 1;
    const guests = parseInt(formData.guests) || 1;
    const guestSurcharge = guests > 2 ? (guests - 2) * 500 : 0;
    return (basePrice * days) + guestSurcharge;
  };

  const loggedInUser = localStorage.getItem("loggedInUser");
  
  if (!loggedInUser) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Please login to access booking</h2>
        <p>You need to be logged in to book a stay.</p>
        <button onClick={() => navigate('/login')} style={{
          padding: '12px 24px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          marginRight: '10px'
        }}>Login</button>
        <button onClick={() => navigate('/')} style={{
          padding: '12px 24px',
          background: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>Go Home</button>
      </div>
    );
  }

  if (!stay) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>No booking data found</h2>
        <button onClick={() => navigate('/')} style={{
          padding: '12px 24px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>Go Home</button>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem 1rem'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 400px',
        gap: '2rem',
        alignItems: 'start'
      }}>
        
        {/* Booking Form */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <button 
              onClick={() => navigate(-1)}
              style={{
                background: 'none',
                border: 'none',
                color: '#667eea',
                fontSize: '16px',
                cursor: 'pointer',
                marginBottom: '1rem'
              }}
            >
              ← Back to Results
            </button>
            
            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#333',
              marginBottom: '0.5rem'
            }}>Complete Your Booking</h1>
            
            <p style={{ color: '#666', fontSize: '1.1rem' }}>
              You're booking: <strong>{stay.name}</strong>
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Personal Information */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#333', marginBottom: '1rem', fontSize: '1.2rem' }}>Personal Information</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: errors.name ? '2px solid #ff6b6b' : '2px solid #e1e5e9',
                      borderRadius: '8px',
                      fontSize: '16px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <span style={{ color: '#ff6b6b', fontSize: '14px' }}>{errors.name}</span>}
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: errors.email ? '2px solid #ff6b6b' : '2px solid #e1e5e9',
                      borderRadius: '8px',
                      fontSize: '16px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    placeholder="Enter your email"
                  />
                  {errors.email && <span style={{ color: '#ff6b6b', fontSize: '14px' }}>{errors.email}</span>}
                </div>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Mobile Number *</label>
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: errors.mobile ? '2px solid #ff6b6b' : '2px solid #e1e5e9',
                    borderRadius: '8px',
                    fontSize: '16px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Enter 10-digit mobile number"
                />
                {errors.mobile && <span style={{ color: '#ff6b6b', fontSize: '14px' }}>{errors.mobile}</span>}
              </div>
            </div>

            {/* Booking Details */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#333', marginBottom: '1rem', fontSize: '1.2rem' }}>Booking Details</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Check-in Date *</label>
                  <input
                    type="date"
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: errors.checkIn ? '2px solid #ff6b6b' : '2px solid #e1e5e9',
                      borderRadius: '8px',
                      fontSize: '16px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                  {errors.checkIn && <span style={{ color: '#ff6b6b', fontSize: '14px' }}>{errors.checkIn}</span>}
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Check-out Date *</label>
                  <input
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    min={formData.checkIn || new Date().toISOString().split('T')[0]}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: errors.checkOut ? '2px solid #ff6b6b' : '2px solid #e1e5e9',
                      borderRadius: '8px',
                      fontSize: '16px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                  {errors.checkOut && <span style={{ color: '#ff6b6b', fontSize: '14px' }}>{errors.checkOut}</span>}
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Number of Guests</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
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
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Number of Days</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={formData.days}
                    onChange={(e) => setFormData({ ...formData, days: e.target.value })}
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
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Special Requests (Optional)</label>
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  rows="3"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #e1e5e9',
                    borderRadius: '8px',
                    fontSize: '16px',
                    outline: 'none',
                    boxSizing: 'border-box',
                    resize: 'vertical'
                  }}
                  placeholder="Any special requests or requirements..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {loading ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </form>
        </div>

        {/* Booking Summary */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          height: 'fit-content',
          position: 'sticky',
          top: '2rem'
        }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#333', marginBottom: '1.5rem' }}>Booking Summary</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <img 
              src={stay.img} 
              alt={stay.name}
              style={{
                width: '100%',
                height: '150px',
                objectFit: 'cover',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}
            />
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem' }}>{stay.name}</h4>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>{stay.location}</p>
          </div>
          
          <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>₹{stay.price} × {formData.days} night{formData.days > 1 ? 's' : ''}</span>
              <span>₹{(stay.price * parseInt(formData.days || 1)).toLocaleString()}</span>
            </div>
            
            {parseInt(formData.guests) > 2 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Extra guest charges</span>
                <span>₹{((parseInt(formData.guests) - 2) * 500).toLocaleString()}</span>
              </div>
            )}
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Service fee</span>
              <span>₹{Math.round(calculateTotal() * 0.05).toLocaleString()}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Taxes</span>
              <span>₹{Math.round(calculateTotal() * 0.12).toLocaleString()}</span>
            </div>
            
            <hr style={{ margin: '1rem 0', border: 'none', borderTop: '2px solid #eee' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: '600' }}>
              <span>Total</span>
              <span>₹{Math.round(calculateTotal() * 1.17).toLocaleString()}</span>
            </div>
          </div>
          
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: '#f8f9fa',
            borderRadius: '8px',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            <p style={{ margin: 0 }}>🛡️ <strong>Free cancellation</strong> up to 24 hours before check-in</p>
          </div>
        </div>
      </div>
    </div>
  );
}
