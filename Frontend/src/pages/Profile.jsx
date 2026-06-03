import React from "react";
import {
  MapPin,
  Calendar,
  Pencil,
  Share2,
  ShieldCheck,
  Code2,
  Bug,
  Cloud,
  Zap,
  Award,
} from "lucide-react";

const badges = [
  ShieldCheck,
  Code2,
  Bug,
  Cloud,
  Zap,
  Award,
];

const techStack = [
  "React",
  "TypeScript",
  "PostgreSQL",
  "AWS",
  "Rust",
  "GraphQL",
  "TailwindCSS",
];

const Profile = () => {
  return (
    <div className="space-y-6 text-white">
      {/* Profile Header */}
      <div className="bg-[#121B38] rounded-2xl p-6 flex justify-between items-center">
        <div className="flex gap-6">
          <div className="w-32 h-40 rounded-xl bg-slate-700 overflow-hidden">
            
          </div>

          <div>
            <h1 className="text-5xl font-bold">Alex Thorne</h1>

            <p className="text-gray-400 text-xl mt-2">
              Full Stack Architect & DevRel
            </p>

            <div className="flex gap-6 mt-5 text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>San Francisco, CA</span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>Joined Jan 2022</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-lg flex items-center gap-2">
            <Pencil size={18} />
            Edit Profile
          </button>

          <button className="border border-slate-600 px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-slate-700">
            <Share2 size={18} />
            Share
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Developer Badges */}
        <div className="col-span-4 bg-[#121B38] rounded-2xl p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-semibold">Developer Badges</h2>
            <span className="text-indigo-400">8 Total</span>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {badges.map((Icon, index) => (
              <div
                key={index}
                className="h-14 rounded-lg bg-[#182449] flex items-center justify-center"
              >
                <Icon size={22} />
              </div>
            ))}
          </div>
        </div>

        {/* Account Info */}
        <div className="col-span-8 bg-[#121B38] rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-5">
            Account Information
          </h2>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="text-sm text-gray-400 block mb-2">
                Full Name
              </label>

              <input
                value="Alex Thorne"
                
                className="w-full bg-[#182449] border border-slate-700 rounded-lg p-3 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 block mb-2">
                Email Address
              </label>

              <input
                value="alex.thorne@devpulse.io"
                className="w-full bg-[#182449] border border-slate-700 rounded-lg p-3 outline-none"
              />
            </div>

            <div className="col-span-2">
              <label className="text-sm text-gray-400 block mb-2">
                Professional Bio
              </label>

              <textarea
                rows="4"
                
                value="Building the future of developer tooling with high-performance React and Rust environments. Passionate about DX and clean architectures."
                className="w-full bg-[#182449] border border-slate-700 rounded-lg p-3 resize-none outline-none"
              />
            </div>
          </div>
        </div>

        {/* Dev Stack */}
        <div className="col-span-6 bg-[#121B38] rounded-2xl p-6">
          <div className="flex justify-between mb-5">
            <h2 className="text-xl font-semibold">Dev Stack</h2>
            <button className="text-indigo-400">Manage</button>
          </div>

          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="bg-[#182449] border border-slate-700 px-4 py-2 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Workspace */}
        <div className="col-span-6 bg-[#121B38] rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-6">
            Workspace Customization
          </h2>

          <p className="text-sm text-gray-400 mb-3">
            Global Accent Color
          </p>

          <div className="flex gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-indigo-500 border-2 border-white"></div>
            <div className="w-12 h-12 rounded-xl bg-emerald-400"></div>
            <div className="w-12 h-12 rounded-xl bg-amber-400"></div>
            <div className="w-12 h-12 rounded-xl bg-purple-500"></div>
          </div>

          <p className="text-sm text-gray-400 mb-3">
            Interface Mode
          </p>

          <div className="grid grid-cols-2 gap-4">
            <button className="bg-[#182449] border border-indigo-500 rounded-xl p-4">
              Deep Workspace
            </button>

            <button className="bg-[#182449] border border-slate-700 rounded-xl p-4">
              High-Key Light
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;