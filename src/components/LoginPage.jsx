import React, { useState } from "react";
import "./LoginPage.css";
import { useNavigate, useLocation } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

if (!passwordRegex.test(password)) {
  alert("Password must be at least 8 characters long and include a number and a special character.");
  return;
}
{password && !passwordRegex.test(password) && (
  <span className="error-msg">Use at least 8 characters, including a number & a special symbol.</span>
)}

     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  {email && !emailRegex.test(email) && (
  <span className="error-msg">Invalid email format</span>
)}

    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!registeredUser) {
      alert("No registered user found. Please register first.");
      return;
    }

    if (registeredUser.email === email && registeredUser.password === password) {
      alert("WELCOME TO Homies@GYM");
      navigate("/app");
    } else {
      alert("Invalid email or password.");
    }
  };

  const reg = () => {
    navigate("/register");
  };

  return (
    <div className="login-container">
      <div className="left-panel">
        <h1 className="logo">Workout</h1>
        <p className="tagline">Track your workouts and stay fit with Homies@GYM.</p>
      </div>

      <div className="right-panel">
    <div className="login-box">
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="login-btn">LOG IN</button>
      </form>
      <hr />
      <button className="create-btn" onClick={reg}>Create New Account</button>
    </div>
  </div>
</div>
  );
};

export default LoginPage;