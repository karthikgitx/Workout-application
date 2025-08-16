import React, { useState, useEffect, useRef } from 'react';
import './Timer.css';


const Timer = () => {
  const [inputTime, setInputTime] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    let timer;

    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft <= 0 && isRunning) {
      setIsRunning(false);
      setTimeLeft(0);
      if (audioRef.current) {
        audioRef.current.play().catch((error) => {
          console.error("Audio play failed:", error);
        });
      }
    }

    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    if (isRunning) return;
    if (audioRef.current) {
      audioRef.current.load();
    }
    setTimeLeft(inputTime);
    setIsRunning(true);
  };

  const handleResume = () => {
    if (timeLeft > 0 && !isRunning) {
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(inputTime);
  };

  const handleStopBeep = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="timer-container">
      <h2>⏱ Workout Timer</h2>

      <input
        type="number"
        min="1"
        value={inputTime}
        onChange={(e) => {
          const value = Math.max(1, Number(e.target.value));
          setInputTime(value);
        }}
        className="time-input"
        placeholder="Enter time in seconds"
      />

      <div className="time-display">
        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
      </div>

      <div className="buttons-grid">
        <div className="row-buttons">
          <button onClick={handleStart} disabled={isRunning}>Start</button>
          <button onClick={() => setIsRunning(false)} disabled={!isRunning}>Pause</button>
        </div>
        <div className="row-buttons">
          <button onClick={handleResume} disabled={isRunning || timeLeft === 0}>Resume</button>
          <button onClick={handleReset}>Reset</button>
        </div>
        <div className="center-button">
          <button onClick={handleStopBeep}>Stop Beep</button>
        </div>
      </div>

      {!isRunning && timeLeft === 0 && (
        <p className="completed-msg">Time's up! Great job!</p>
      )}

      <audio ref={audioRef} src="/sound/alarm.mp3" preload="auto" />
    </div>
  );
};

export default Timer;
