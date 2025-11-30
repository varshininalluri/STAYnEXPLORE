import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const storedUser = localStorage.getItem("loggedInUser");
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  return (
    <>
      <nav className="navbar">
        <h2 className="logo">STAYnEXPLORE</h2>

        <div className="nav-right">

          {/* BEFORE LOGIN */}
          {!storedUser && (
            <>
              <button className="nav-btn" onClick={() => setShowLogin(true)}>
                Login
              </button>

              <button className="nav-btn signup-btn" onClick={() => setShowSignup(true)}>
                Signup
              </button>
            </>
          )}

          {/* AFTER LOGIN */}
          {storedUser && (
            <div className="user-box" onClick={() => setDropdown(!dropdown)}>
              Hi, {storedUser} ▼

              {dropdown && (
                <div className="dropdown">
                  <p>My Bookings</p>
                  <p>Profile</p>
                  <p onClick={logout}>Logout</p>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* LOGIN POPUP */}
      {showLogin && (
        <div className="modal-bg">
          <div className="modal-box">
            <span className="close-btn" onClick={() => setShowLogin(false)}>✖</span>
            <h2>Login</h2>

            <form onSubmit={(e) => handleLogin(e, setShowLogin)}>
              <input type="email" name="email" placeholder="Email" required />
              <input type="password" name="password" placeholder="Password" required />
              <button className="submit-btn">Login</button>
            </form>
          </div>
        </div>
      )}

      {/* SIGNUP POPUP */}
      {showSignup && (
        <div className="modal-bg">
          <div className="modal-box">
            <span className="close-btn" onClick={() => setShowSignup(false)}>✖</span>
            <h2>Signup</h2>

            <form onSubmit={(e) => handleSignup(e, setShowSignup)}>
              <input type="text" name="name" placeholder="Full Name" required />
              <input type="email" name="email" placeholder="Email" required />
              <input type="password" name="password" placeholder="Password" required />
              <button className="submit-btn">Create Account</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

function handleLogin(e, closeModal) {
  e.preventDefault();

  const email = e.target.email.value.trim();
  const password = e.target.password.value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find((u) => u.email === email);

  if (!user) {
    alert("Email doesn't exist. Please sign up.");
    return;
  }

  if (user.password !== password) {
    alert("Incorrect password.");
    return;
  }

  localStorage.setItem("loggedInUser", user.name);
  closeModal(false);
  window.location.reload();
}

function handleSignup(e, closeModal) {
  e.preventDefault();

  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const password = e.target.password.value;

  if (!/^[A-Za-z ]+$/.test(name)) {
    alert("Name should contain only letters.");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let exists = users.some((u) => u.email === email);

  if (exists) {
    alert("Email already exists.");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created successfully!");
  closeModal(false);
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.reload();
}

export default Navbar;
