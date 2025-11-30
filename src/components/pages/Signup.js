import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("tourist");
  const navigate = useNavigate();

  function handleSignup(e) {
    e.preventDefault();
    setLoading(true);

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    // Name validation
    if (!/^[A-Za-z ]+$/.test(name)) {
      setMsg("Name should contain only letters.");
      setLoading(false);
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.some((u) => u.email === email);

    setTimeout(() => {
      if (exists) {
        setMsg("Email already exists.");
        setLoading(false);
        return;
      }

      users.push({ name, email, password, role });
      localStorage.setItem("users", JSON.stringify(users));

      setMsg("Account created successfully!");
      setTimeout(() => navigate("/login"), 1500);
    }, 800);
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px',
        position: 'relative'
      }}>
        <Link to="/" style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          color: '#667eea',
          textDecoration: 'none',
          fontSize: '18px',
          fontWeight: 'bold'
        }}>← Back</Link>

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{
            color: '#333',
            fontSize: '28px',
            fontWeight: '600',
            margin: '0 0 10px 0'
          }}>Create Account</h2>
          <p style={{ color: '#666', margin: 0 }}>Join STAYnEXPLORE today</p>
        </div>

        <form onSubmit={handleSignup}>
          <div style={{ marginBottom: '20px' }}>
            <input 
              name="name" 
              type="text" 
              placeholder="Full Name" 
              required 
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #e1e5e9',
                borderRadius: '8px',
                fontSize: '16px',
                transition: 'border-color 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <input 
              name="email" 
              type="email" 
              placeholder="Email Address" 
              required 
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #e1e5e9',
                borderRadius: '8px',
                fontSize: '16px',
                transition: 'border-color 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
            />
          </div>
          
          <div style={{ marginBottom: '25px' }}>
            <input 
              name="password" 
              type="password" 
              placeholder="Password" 
              required 
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #e1e5e9',
                borderRadius: '8px',
                fontSize: '16px',
                transition: 'border-color 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
            />
          </div>
          
          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>I am a:</label>
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #e1e5e9',
                borderRadius: '8px',
                fontSize: '16px',
                outline: 'none',
                boxSizing: 'border-box',
                background: 'white'
              }}
            >
              <option value="tourist">🧳 Tourist</option>
              <option value="homestay_host">🏠 Homestay Host</option>
              <option value="local_guide">🗺️ Local Guide</option>
            </select>
          </div>
          
          <button 
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '18px 24px',
              background: loading ? 'linear-gradient(135deg, #ccc 0%, #999 100%)' : 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '17px',
              fontWeight: '700',
              letterSpacing: '0.5px',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              marginBottom: '25px',
              boxShadow: loading ? 'none' : '0 8px 20px rgba(40, 167, 69, 0.3)',
              transform: 'translateY(0)',
              textTransform: 'uppercase'
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 25px rgba(40, 167, 69, 0.4)';
              }
            }}
            onMouseOut={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(40, 167, 69, 0.3)';
              }
            }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ 
                  width: '16px', 
                  height: '16px', 
                  border: '2px solid #fff', 
                  borderTop: '2px solid transparent', 
                  borderRadius: '50%', 
                  animation: 'spin 1s linear infinite' 
                }}></span>
                Creating Account...
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                ✨ Create Account
              </span>
            )}
          </button>
          
          <style>
            {`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>
        </form>

        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            padding: '20px', 
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', 
            borderRadius: '12px',
            marginBottom: '20px'
          }}>
            <p style={{ color: '#666', margin: '0 0 15px 0', fontSize: '15px' }}>Already have an account?</p>
            <Link 
              to="/login" 
              style={{
                display: 'inline-block',
                padding: '12px 30px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: '15px',
                borderRadius: '25px',
                transition: 'all 0.3s ease',
                boxShadow: '0 6px 15px rgba(102, 126, 234, 0.3)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 6px 15px rgba(102, 126, 234, 0.3)';
              }}
            >
              🔐 Sign In
            </Link>
          </div>
          
          <div style={{ 
            padding: '15px', 
            background: `linear-gradient(135deg, ${role === 'tourist' ? '#e3f2fd' : role === 'homestay_host' ? '#f3e5f5' : '#e8f5e8'} 0%, ${role === 'tourist' ? '#bbdefb' : role === 'homestay_host' ? '#e1bee7' : '#c8e6c8'} 100%)`,
            borderRadius: '10px',
            fontSize: '14px', 
            color: '#555',
            border: `2px solid ${role === 'tourist' ? '#2196f3' : role === 'homestay_host' ? '#9c27b0' : '#4caf50'}20`
          }}>
            {role === 'tourist' && '🧳 Perfect! You\'ll have access to book amazing stays'}
            {role === 'homestay_host' && '🏠 Great! You can start listing your properties'}
            {role === 'local_guide' && '🗺️ Awesome! Share your expertise with travelers'}
          </div>
        </div>

        {msg && (
          <div style={{
            marginTop: '20px',
            padding: '12px',
            background: msg.includes('successfully') ? '#d4edda' : '#f8d7da',
            color: msg.includes('successfully') ? '#155724' : '#721c24',
            borderRadius: '6px',
            textAlign: 'center',
            fontSize: '14px'
          }}>
            {msg}
          </div>
        )}
      </div>
    </div>
  );
}

export default Signup;
