import React, { useEffect, useState } from "react";
import axios from "axios";

const GitHubContribution = () => {
  const [weeks, setWeeks] = useState([]);
  const [totalContributions, setTotalContributions] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContributions();
  }, []);

  const fetchContributions = async () => {
    try {
      const res = await axios.get(
        "https://github-contributions-api.jogruber.de/v4/Dhruvthakor29"
      );

      const currentYear = new Date().getFullYear();

      // Current year contributions only
      const currentYearData = res.data.contributions.filter(
        (day) =>
          new Date(day.date).getFullYear() === currentYear
      );

      setTotalContributions(
        res.data.total[currentYear] || 0
      );

      // Convert to GitHub-style columns (7 days per week)
      const groupedWeeks = [];

      for (let i = 0; i < currentYearData.length; i += 7) {
        groupedWeeks.push(
          currentYearData.slice(i, i + 7)
        );
      }

      setWeeks(groupedWeeks);
    } catch (error) {
      console.error("Error fetching contributions:", error);
    } finally {
      setLoading(false);
    }
  };

  const getColor = (count) => {
    if (count === 0) return "#1e293b";
    if (count <= 2) return "#312e81";
    if (count <= 5) return "#4338ca";
    if (count <= 10) return "#6366f1";
    return "#a5b4fc";
  };

  if (loading) {
    return (
      <div className="bg-dashboard border border-border rounded-3xl p-6">
        <h2 className="text-white text-lg font-semibold">
          GitHub Activity
        </h2>

        <div className="mt-4 animate-pulse h-32 bg-slate-800 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="bg-dashboard border border-border rounded-3xl p-6 shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-xl font-semibold">
            GitHub Activity
          </h2>

          <p className="text-text-secondary text-sm">
            {totalContributions} contributions this year
          </p>
        </div>

        <a
          href="https://github.com/Dhruvthakor29"
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:text-primary-light transition-colors"
        >
          View Profile
        </a>
      </div>

      {/* Heatmap */}
      <div className="overflow-x-auto pb-3">
        <div className="flex gap-[4px] min-w-max">
          {weeks.map((week, weekIndex) => (
            <div
              key={weekIndex}
              className="flex flex-col gap-[4px]"
            >
              {week.map((day) => (
                <div
                  key={day.date}
                  title={`${day.count} contributions on ${day.date}`}
                  className="
                    w-3.5
                    h-3.5
                    rounded-[3px]
                    cursor-pointer
                    transition-all
                    hover:scale-125
                  "
                  style={{
                    backgroundColor: getColor(day.count),
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-5">
        <span className="text-xs text-text-muted">
          Less
        </span>

        <div className="w-3 h-3 rounded-sm bg-slate-800" />
        <div
          className="w-3 h-3 rounded-sm"
          style={{ backgroundColor: "#312e81" }}
        />
        <div
          className="w-3 h-3 rounded-sm"
          style={{ backgroundColor: "#4338ca" }}
        />
        <div
          className="w-3 h-3 rounded-sm"
          style={{ backgroundColor: "#6366f1" }}
        />
        <div
          className="w-3 h-3 rounded-sm"
          style={{ backgroundColor: "#a5b4fc" }}
        />

        <span className="text-xs text-text-muted">
          More
        </span>
      </div>
    </div>
  );
};

export default GitHubContribution;