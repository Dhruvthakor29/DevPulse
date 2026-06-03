import React, { useState, useEffect } from "react";

const Pomodoro = () => {
  const FOCUS_TIME = 25 * 60; // 25 minutes

  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds) => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(FOCUS_TIME);
  };

  return (
    <div className="bg-[#121B38] rounded-xl p-5">
      <p className="text-gray-400 text-xs mb-5">POMODORO</p>

      <div className="flex justify-center">
        <div className="w-36 h-36 border-4 border-indigo-400 rounded-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-indigo-300">
              {formatTime(timeLeft)}
            </h1>
            <p className="text-xs text-gray-400">
              {isRunning ? "FOCUSING" : "PAUSED"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={handleStartPause}
          className="w-10 h-10 rounded-lg bg-[#1B274A] text-white hover:bg-[#24345f]"
        >
          {isRunning ? "⏸" : "▶"}
        </button>

        <button
          onClick={handleReset}
          className="w-10 h-10 rounded-lg bg-[#1B274A] text-white hover:bg-[#24345f]"
        >
          ↻
        </button>
      </div> 
    </div>
  );
};

export default Pomodoro;