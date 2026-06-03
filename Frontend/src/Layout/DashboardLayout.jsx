import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom"; import {
  LayoutDashboard,
  User,
  Timer,
  HeartPulse,
  Bell,
  Bot,
  Monitor ,
  FolderKanban,
  Wrench,
  BarChart3,
  Settings,
} from "lucide-react";

const DashboardLayout = () => {


  const sidebarItems = [
    {
      id: 1,
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      id: 2,
      name: "Profile",
      icon: User,
      path: "profile",
    },
    {
      id: 3,
      name: "Productivity",
      icon: Timer,
      path: "productivity",
    },
    {
      id: 4,
      name: "Health",
      icon: HeartPulse,
      path: "health",
    },
    {
      id: 5,
      name: "Notifications",
      icon: Bell,
      path: "notifications",
    },
    {
      id: 6,
      name: "AI Assistant",
      icon: Bot,
      path: "ai-assistant",
    },
    {
      id: 7,
      name: "GitHub",
      icon: Monitor   ,
      path: "github",
    },
    {
      id: 8,
      name: "Projects",
      icon: FolderKanban,
      path: "projects",
    },
    {
      id: 9,
      name: "Utilities",
      icon: Wrench,
      path: "utilities",
    },
    {
      id: 10,
      name: "Analytics",
      icon: BarChart3,
      path: "analytics",
    },
    {
      id: 11,
      name: "Settings",
      icon: Settings,
      path: "settings",
    },
  ];




  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="flex">
      <aside className="fixed">
        <div className="w-64 h-screen bg-dashboard flex flex-col justify-between p-4 shadow-lg">
          <div>
            <h2 className="text-2xl font-bold text-text-db mb-6">
              Dashboard
            </h2>

            <nav className="space-y-1 text-text-primary">
              {sidebarItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    end={item.path === "/dashboard"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 p-3 rounded-lg transition-all ${isActive
                        ? "bg-primary text-white"
                        : "hover:bg-gray-100 hover:text-black"
                      }`
                    }
                  >
                    <Icon size={20} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto pt-4 border-t border-border">
            <button
              onClick={handleLogout}
              className="w-full rounded-xl bg-primary py-3 font-semibold text-white transition hover:opacity-90"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;