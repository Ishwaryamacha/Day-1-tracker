
import { useState, useEffect } from "react";
import Timer from "./Components/Timer";
import Controls from "./Components/Controls";
import SessionList from "./Components/SessionList";
import Stats from "./Components/Stats";

const DEFAULT_TIME = 1500; // 25 minutes

function App() {
  const [inputMinutes, setInputMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(() => {
  return JSON.parse(localStorage.getItem("sessions")) || [];
  });

  // Timer logic
  useEffect(() => {
    let interval = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      saveSession();
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("sessions", JSON.stringify(sessions));
  }, [sessions]);

  const pauseTimer = () => setIsRunning(false);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(inputMinutes * 60);
  };

  const saveSession = () => {
    const newSession = {
      duration: inputMinutes * 60 ,
      date: new Date().toLocaleString(),
    };
    setSessions((prev) => [newSession, ...prev]);
  };


  return (
   <div className="app">
    <h1>Focus Session Tracker</h1>

    {/* 👇 ADD THIS HERE */}
    <div className="time-input">
      <input
        type="number"
        value={inputMinutes}
        onChange={(e) => setInputMinutes(Number(e.target.value))}
        disabled={isRunning}
      />
      <span> minutes</span>
    </div>

    {/* 👇 Already exists */}
    <Timer timeLeft={timeLeft} />

    <Controls
      onStart={() => {
        setTimeLeft(inputMinutes * 60);
        setIsRunning(true);
      }}
      onPause={pauseTimer}
      onReset={resetTimer}
      isRunning={isRunning}
    />

    <Stats sessions={sessions} />
    <SessionList sessions={sessions} />
  </div>
);
}

export default App;