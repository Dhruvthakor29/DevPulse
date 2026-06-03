import React from "react";
import { Play, SkipForward, RotateCcw } from "lucide-react";
import DeepWorkEngine from "../components/DeepWorkEngine";

const Productivity = () => {
  const tasks = [
    "Refactor Auth Middleware",
    "API Documentation Update",
    "UI Bug Dashboard Overview",
    "Unit Tests For Stripe Flow",
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
     <DeepWorkEngine/>

      {/* Active Tasks */}
      <div className="bg-[#121B38] rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">
          Active Session
        </h3>

        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task}
              className="bg-[#0F1730] border border-[#202E52] rounded-lg p-3"
            >
              <p className="text-white text-sm">{task}</p>
            </div>
          ))}
        </div>

        <button className="mt-5 w-full py-2 border border-indigo-400 rounded-lg text-indigo-300">
          Add Subtask
        </button>
      </div>

      {/* Weekly Chart */}
      <div className="col-span-2 bg-[#121B38] rounded-xl p-5 h-[250px]">
        <h3 className="text-white">Weekly Productivity</h3>

        <div className="h-[180px] flex items-end gap-4 mt-6">
          {[40, 80, 60, 90, 100, 30, 20].map((h, i) => (
            <div
              key={i}
              className="bg-indigo-400 rounded-t-md flex-1"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* Planner */}
      <div className="bg-[#121B38] rounded-xl p-5">
        <h3 className="text-white mb-4">Daily Planner</h3>

        <div className="space-y-4">
          <div>
            <p className="text-indigo-300">Morning Sync</p>
            <span className="text-gray-400 text-xs">
              09:00 AM
            </span>
          </div>

          <div>
            <p className="text-indigo-300">Deep Work Block</p>
            <span className="text-gray-400 text-xs">
              11:30 AM
            </span>
          </div>

          <div>
            <p className="text-indigo-300">Lunch Break</p>
            <span className="text-gray-400 text-xs">
              01:00 PM
            </span>
          </div>

          <div>
            <p className="text-indigo-300">Client Review</p>
            <span className="text-gray-400 text-xs">
              03:30 PM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Productivity;