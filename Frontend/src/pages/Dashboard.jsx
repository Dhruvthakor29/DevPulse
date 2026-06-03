import React from "react";
import {
  Clock3,
  Heart,
  CheckCircle2,
  GitCommit,
  Cloud,
} from "lucide-react";
import Pomodoro from "../components/Pomodoro";
import GitHubContributionCard from "../components/GitHubContributionCard";

const Dashboard = () => {
  const stats = [
    {
      title: "Focus Time",
      value: "5h 42m",
      icon: <Clock3 size={16} />,
    },
    {
      title: "Tasks Done",
      value: "12/15",
      icon: <CheckCircle2 size={16} />,
    },
    {
      title: "Commits",
      value: "28 Today",
      icon: <GitCommit size={16} />,
    },
    {
      title: "Health Score",
      value: "94%",
      icon: <Heart size={16} />,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-[#121B38] border border-[#1D294D] rounded-xl p-4"
          >
            <div className="flex justify-between text-gray-400 text-xs">
              <span>{item.title}</span>
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold text-white mt-4">
              {item.value}
            </h3>
          </div>
        ))}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-3 gap-4">
        
        <Pomodoro/>

        {/* Tasks */}
        <div className="bg-[#121B38] rounded-xl p-5">
          <div className="flex justify-between mb-4">
            <h3 className="text-white">Today's Tasks</h3>
            <button className="text-indigo-400">Add New</button>
          </div>

          <div className="space-y-3">
            {[
              "Refactor Auth Middleware",
              "Implement Dashboard Grid",
              "Team Standup Call",
            ].map((task) => (
              <div
                key={task}
                className="bg-[#0F1730] p-3 rounded-lg border border-[#202E52]"
              >
                <p className="text-white text-sm">{task}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Weather */}
        <div className="bg-[#121B38] rounded-xl p-5 flex flex-col items-center justify-center">
          <Cloud className="text-indigo-300" size={48} />
          <h2 className="text-5xl font-bold text-white mt-3">24°C</h2>
          <p className="text-gray-400 text-center">
            Partly Cloudy
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="grid grid-cols-2 gap-4">
       
            <GitHubContributionCard/>
        

        <div className="bg-[#121B38] rounded-xl p-4">
          <h3 className="text-white mb-4">Current Session</h3>

          <h1 className="text-5xl text-green-400 font-bold">
            02:16:32
          </h1>

          <p className="text-gray-400 mt-3">
            Working on devpulse-dashboard-v2
          </p>

          <button className="mt-5 px-4 py-2 bg-red-500 rounded-lg">
            Stop Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;