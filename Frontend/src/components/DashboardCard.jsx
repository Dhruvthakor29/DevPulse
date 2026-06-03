import React from "react";
import { Timer , CircleCheck } from "lucide-react";

const DashboardCard = () => {
  return (
    <div className="w-65 h-28 bg-[#121B38] border border-[#263256] rounded-xl p-4 flex flex-col justify-between shadow-md">
      <div className="flex items-center justify-between">
        <h3 className="text-[12px] tracking-[3px] font-medium text-gray-300 uppercase">
          Focus Time
        </h3>

       <CircleCheck color="#00ff04" strokeWidth={1.75} />
      </div>

      <div>
        <h2 className="text-3xl font-bold text-indigo-200">
          5h <span className="text-2xl">42m</span>
        </h2>
      </div>
    </div>
  );
};

export default DashboardCard;