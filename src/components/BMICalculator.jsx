import React, { useState } from "react";
import "./BMICalculator.css";
const BMICalculator = () => {
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState(null);
    const [category, setCategory] = useState("");
    const calculateBMI = (e) => {
        e.preventDefault();
        if (height && weight) {
            const heightInMeters = height / 100;
            const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
            setBmi(bmi);

            if (bmi < 18.5) {
                setCategory("UnderWeight");
            }
            else if (bmi >= 18.5 && bmi <= 24.9) {
                setCategory("NormalWeight");
            } else if (bmi >= 25 && bmi <= 29.9) {
                setCategory("OverWeight");
            } else {
                setCategory("Obese");
            }
        }
    }
  return (
    <div className="login-container">
      <div className="left-panel">
        <h1 className="logo">BMI</h1>
        <p className="tagline">Body Mass Index (BMI) is a medical screening tool that estimates body fat based on a person's height and weight.</p>
      </div>

      <div className="right-panel">
        <div className="login-box">
          <form>
          <input type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Enter your weight" />

            <input type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Enter your height" />

            <button type="submit" className="login-btn" onClick={calculateBMI}>CALCULATE</button>
          </form>
        </div>
      </div>
      {bmi && (
  <div
    className="modal fade show"
    style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    tabIndex="-1"
  >
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Your BMI Result</h5>
          <button
            type="button"
            className="btn-close"
            onClick={() => setBmi(null)}
            aria-label="Close"
          ></button>
        </div>
        <div className="modal-body">
          <p><strong>BMI:</strong> {bmi}</p>
          <p><strong>Category:</strong> {category}</p>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={() => setBmi(null)}>
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default BMICalculator;
