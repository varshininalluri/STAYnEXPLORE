import React, { useState, useEffect } from "react";
import "./AuthModal.css";

export default function AuthModal({ type, closeModal, onLogin }) {
  const [modalType, setModalType] = useState(type);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Switch between login/signup when parent changes
  useEffect(() => {
    setModalType(type);
  }, [type]);

  // Validate full name for signup
  const validateName = (name) => /^[A-Za-z ]+$/.test(name);

  // Handle Login / Signup
  const handleSubmit = () => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (modalType === "signup") {
      if (!validateName(name)) {
        setError("Name must contain only letters.");
        return;
      }

      const exists = users.some((u) => u.email === email);
      if (exists) {
        setError("Email already exists.");
        return;
      }

      const newUser = { name, email, password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("loggedUser", JSON.stringify(newUser));
      onLogin(newUser);
      closeModal();
      return;
    }

    // LOGIN
    const user = users.find((u) => u.email === email);

    if (!user) {
      setError("Email doesn't exist.");
      return;
    }

    if (user.password !== password) {
      setError("Incorrect password.");
      return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(user));
    onLogin(user);
    closeModal();
  };

  return (
    <div className="auth-modal-container">
      <div className="auth-modal">
        <button className="close-btn" onClick={closeModal}>×</button>

        <div className="auth-left">
          <h2>{modalType === "login" ? "Welcome back" : "Create account"}</h2>
          <p>Log in or sign up to book your stays and guides.</p>
        </div>

        <div className="auth-right">
          {modalType === "signup" && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </>
          )}

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button className="submit-btn" onClick={handleSubmit}>
            {modalType === "login" ? "Login" : "Sign Up"}
          </button>

          {/* SWITCH BETWEEN LOGIN & SIGNUP */}
          <p className="switch-text">
            {modalType === "login" ? (
              <>
                New here?{" "}
                <span className="switch-link" onClick={() => setModalType("signup")}>
                  Create account
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span className="switch-link" onClick={() => setModalType("login")}>
                  Login
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
