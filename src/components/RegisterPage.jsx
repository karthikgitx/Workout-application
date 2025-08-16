import React, { useState } from "react";
import "./RegisterPage.css";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const RegisterPage = () => {
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");
  const [Height, setHeight] = useState("");
  const [Weight, setWeight] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

 const handleRegister = (e) => {
  e.preventDefault();

  const ageNum = parseInt(Age);
if (isNaN(ageNum) || ageNum < 13 || ageNum > 120) {
  alert("Please enter a valid age between 13 and 120 years.");
  return;
}
{Age && (parseInt(Age) < 13 || parseInt(Age) > 120) && (
  <span className="error-msg">Age must be between 13 and 120 years.</span>
)}

  const heightNum = parseFloat(Height);
if (isNaN(heightNum) || heightNum < 90 || heightNum > 250) {
  alert("Please enter a valid height between 90 and 250 cm.");
  return;
}
{Height && (parseFloat(Height) < 90 || parseFloat(Height) > 250) && (
  <span className="error-msg">Height must be between 90 and 250 cm.</span>
)}

  const weightNum = parseFloat(Weight);
if (isNaN(weightNum) || weightNum < 20 || weightNum > 300) {
  alert("Please enter a valid weight between 20 and 300 Kg.");
  return;
}
{Weight && (parseFloat(Weight) < 20 || parseFloat(Weight) > 300) && (
  <span className="error-msg">Weight must be between 20 and 300 Kg.</span>
)}

  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

if (!passwordRegex.test(password)) {
  alert("Password must be at least 8 characters long, include one number and one special character.");
  return;
}
{password && !passwordRegex.test(password) && (
  <span className="error-msg">Use at least 8 characters, with a number & special symbol.</span>
)}

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }
  {email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && (
  <span className="error-msg">Invalid email format</span>
)}


  const user = { Name, Age, Height, Weight, email, password };
  localStorage.setItem("registeredUser", JSON.stringify(user));

  alert(`Registered successfully with email: ${email}`);
  navigate("/");
};

  return (
    <div className="login-container">
      <div className="left-panel">
        <h1 className="logo">Workout</h1>
        <p className="tagline">Track your workouts and stay fit with  Homie@GYM.</p>
      </div>

      <div className="right-panel">
        <div className="login-box">
          <form onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Full Name"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Age"
              value={Age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Height (Cm)"
              value={Height}
              onChange={(e) => setHeight(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Weight (Kg)"
              value={Weight}
              onChange={(e) => setWeight(e.target.value)}
              required
            />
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
            <button type="submit" className="login-btn">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;