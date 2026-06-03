import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";

const DeepWorkEngine = () => {
  const FOCUS_TIME = 25 * 60; // 25 min
  const BREAK_TIME = 5 * 60; // 5 min

  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("Focus");

  useEffect(() => {
    let interval;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      if (mode === "Focus") {
        setMode("Break");
        setTimeLeft(BREAK_TIME);
      } else {
        setMode("Focus");
        setTimeLeft(FOCUS_TIME);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const formatTime = (seconds) => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");

    return `${mins}:${secs}`;
  };

  const handleStartPause = () => {
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setMode("Focus");
    setTimeLeft(FOCUS_TIME);
  };

  const handleSkip = () => {
    if (mode === "Focus") {
      setMode("Break");
      setTimeLeft(BREAK_TIME);
    } else {
      setMode("Focus");
      setTimeLeft(FOCUS_TIME);
    }
  };

  return (
    <div className="col-span-2 bg-[#121B38] rounded-xl p-6">
      <h2 className="text-white text-2xl font-bold">
        Deep Work Engine
      </h2>

      <p className="text-gray-400 text-sm">
        Maximize focus and track development velocity
      </p>

      <div className="h-[400px] flex flex-col items-center justify-center">
        <span className="text-indigo-400 text-lg mb-4">
          {mode} Session
        </span>

        <h1 className="text-[120px] font-bold text-indigo-200 leading-none">
          {formatTime(timeLeft)}
        </h1>

        <div className="flex gap-4 mt-8">
          <button
            onClick={handleReset}
            className="w-12 h-12 rounded-lg bg-[#1A2648] flex items-center justify-center hover:bg-[#24355e]"
          >
            <RotateCcw className="text-white" size={20} />
          </button>

          <button
            onClick={handleStartPause}
            className="w-16 h-16 rounded-xl bg-indigo-400 flex items-center justify-center hover:bg-indigo-500 transition"
          >
            {isRunning ? (
              <Pause fill="white" className="text-white" />
            ) : (
              <Play fill="white" className="text-white ml-1" />
            )}
          </button>

          <button
            onClick={handleSkip}
            className="w-12 h-12 rounded-lg bg-[#1A2648] flex items-center justify-center hover:bg-[#24355e]"
          >
            <SkipForward className="text-white" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeepWorkEngine;
