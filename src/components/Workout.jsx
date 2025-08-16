import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Workout.css";

function Workout() {
  const navigate = useNavigate();
  const [exercise, setExercise] = useState({ type: "", value: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!exercise.type || !exercise.value) {
      alert("Please select both type and value.");
      return;
    }

    navigate("/app/selectWorkout", {
      state: { Exercise: exercise }
    });
  };

  return (
    <div className="login-container">
      <div className="left-panel">
        <h1 className="logo">Choose Your Exercise</h1>
        <p className="tagline">Track your Exercise with Homies@GYM.</p>
      </div>

      <div className="right-panel">
        <div className="login-box">
          <form onSubmit={handleSubmit}>
            <label htmlFor="exerciseType">Exercise</label>
            <select
              id="exerciseType"
              value={exercise.type}
              onChange={(e) => setExercise({ type: e.target.value, value: "" })}
            >
              <option value="">Select</option>
              <option value="type">Exercise type</option>
              <option value="muscle">Muscle group</option>
            </select>

            {exercise.type === "muscle" && (
              <>
                <label htmlFor="muscle">Muscle Group</label>
                <select
                  id="muscle"
                  value={exercise.value}
                  onChange={(e) =>
                    setExercise((prev) => ({ ...prev, value: e.target.value }))
                  }
                >
                  <option value="">Select</option>
                  <option value="abdominals">abdominals</option>
                  <option value="abductors">abductors</option>
                  <option value="adductors">adductors</option>
                  <option value="biceps">biceps</option>
                  <option value="calves">calves</option>
                  <option value="chest">chest</option>
                  <option value="forearms">forearms</option>
                  <option value="glutes">glutes</option>
                  <option value="hamstrings">hamstrings</option>
                  <option value="lats">lats</option>
                  <option value="lower_back">lower back</option>
                  <option value="middle_back">middle back</option>
                  <option value="neck">neck</option>
                  <option value="quadriceps">quadriceps</option>
                  <option value="traps">traps</option>
                  <option value="triceps">triceps</option>
                </select>
              </>
            )}

            {exercise.type === "type" && (
              <>
                <label htmlFor="exerciseDetail">Exercise Type</label>
                <select
                  id="exerciseDetail"
                  value={exercise.value}
                  onChange={(e) =>
                    setExercise((prev) => ({ ...prev, value: e.target.value }))
                  }
                >
                  <option value="">Select</option>
                  <option value="cardio">cardio</option>
                  <option value="olympic_weightlifting">olympic weightlifting</option>
                  <option value="plyometrics">plyometrics</option>
                  <option value="powerlifting">powerlifting</option>
                  <option value="strength">strength</option>
                  <option value="stretching">stretching</option>
                  <option value="strongman">strongman</option>
                </select>
              </>
            )}

            <button type="submit" className="login-btn">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Workout;