import React from "react";
import {
  UserCheck,
  Layers,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Calendar,
  MoreVertical,
  School,
  GraduationCap,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- MOCK DATA ---
const attendanceData = [
  { name: "Mon", students: 400, teachers: 390 },
  { name: "Tue", students: 420, teachers: 380 },
  { name: "Wed", students: 380, teachers: 395 },
  { name: "Thu", students: 450, teachers: 400 },
  { name: "Fri", students: 430, teachers: 390 },
  { name: "Sat", students: 350, teachers: 350 },
];

const feeCollectionData = [
  { name: "Week 1", total: 42000, target: 45000 },
  { name: "Week 2", total: 38000, target: 45000 },
  { name: "Week 3", total: 51000, target: 45000 },
  { name: "Week 4", total: 44000, target: 45000 },
];

const recentNotices = [
  {
    id: 1,
    title: "Annual Sports Day 2026",
    date: "March 15, 2026",
    tag: "Event",
    priority: "High",
  },
  {
    id: 2,
    title: "Final Examination Schedule",
    date: "March 10, 2026",
    tag: "Exam",
    priority: "Urgent",
  },
  {
    id: 3,
    title: "Holiday List - Quarter 2",
    date: "March 05, 2026",
    tag: "Holiday",
    priority: "Normal",
  },
];

const stats = [
  {
    label: "Total Students",
    value: "1,248",
    icon: GraduationCap,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    trend: "up",
    percentage: "12%",
  },
  {
    label: "Active Teachers",
    value: "84",
    icon: UserCheck,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    trend: "up",
    percentage: "4%",
  },
  {
    label: "Total Classes",
    value: "32",
    icon: Layers,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    trend: "none",
    percentage: "0%",
  },
  {
    label: "Monthly Revenue",
    value: "$42.5k",
    icon: CreditCard,
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    trend: "down",
    percentage: "3%",
  },
];

// --- COMPONENTS ---

const StatCard = ({ stat }: { stat: (typeof stats)[0] }) => {
  const Icon = stat.icon;
  return (
    <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-[2rem] hover:bg-slate-800/40 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-4 rounded-2xl", stat.bg)}>
          <Icon size={24} className={stat.color} />
        </div>
        <div
          className={cn(
            "flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full",
            stat.trend === "up"
              ? "text-emerald-400 bg-emerald-400/5"
              : stat.trend === "down"
                ? "text-rose-400 bg-rose-400/5"
                : "text-slate-400 bg-slate-400/5",
          )}
        >
          {stat.trend === "up" ? (
            <ArrowUpRight size={14} />
          ) : stat.trend === "down" ? (
            <ArrowDownRight size={14} />
          ) : null}
          {stat.percentage}
        </div>
      </div>
      <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
      <h3 className="text-3xl font-black text-white group-hover:scale-105 transition-transform duration-300 origin-left">
        {stat.value}
      </h3>
    </div>
  );
};

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-slate-800/40">
        <div>
          <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-1">
            Administrative Overview
          </h2>
          <h1 className="text-4xl font-black text-white tracking-tight">
            Dashboard Summary
          </h1>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-300 text-sm font-bold hover:bg-slate-800 transition-colors flex items-center gap-2">
            <Calendar size={18} />
            Period: Last 30 Days
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-colors flex items-center gap-2">
            <Bell size={18} />
            System Status
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} stat={stat} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Attendance Area Chart */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800/60 p-8 rounded-[2.5rem]">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-black text-white">
                Daily Attendance
              </h3>
              <p className="text-slate-500 text-sm font-medium">
                Tracking student & teacher physical presence
              </p>
            </div>
            <button className="p-2 text-slate-500 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient
                    id="colorStudents"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="colorTeachers"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#1e293b"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  dx={-10}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "16px",
                    color: "#fff",
                  }}
                  itemStyle={{ fontSize: "12px", fontWeight: "bold" }}
                />
                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorStudents)"
                />
                <Area
                  type="monotone"
                  dataKey="teachers"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorTeachers)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Notice Board List */}
        <div className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-[2.5rem] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-white">Notice Board</h3>
            <button className="text-blue-500 text-xs font-black uppercase hover:text-blue-400 transition-colors">
              View All
            </button>
          </div>

          <div className="space-y-4 flex-1">
            {recentNotices.map((notice) => (
              <div
                key={notice.id}
                className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start gap-3 mb-2">
                  <h4 className="font-bold text-slate-200 group-hover:text-white transition-colors">
                    {notice.title}
                  </h4>
                  <span
                    className={cn(
                      "text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter",
                      notice.priority === "Urgent"
                        ? "bg-rose-500/20 text-rose-400"
                        : notice.priority === "High"
                          ? "bg-amber-500/20 text-amber-400"
                          : "bg-blue-500/20 text-blue-400",
                    )}
                  >
                    {notice.priority}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 font-medium">
                    <Calendar size={12} /> {notice.date}
                  </span>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 font-medium">
                    <Bell size={12} /> {notice.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800/60">
            <button className="w-full py-4 rounded-2xl bg-slate-800 border border-slate-700 text-white font-bold hover:bg-slate-700 transition-all text-sm">
              Publish New Announcement
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-black text-white mb-8">
            Fee Collection Goal
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feeCollectionData}>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "16px",
                  }}
                />
                <Bar dataKey="total" radius={[8, 8, 0, 0]} barSize={24}>
                  {feeCollectionData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.total >= entry.target ? "#3b82f6" : "#64748b"}
                    />
                  ))}
                </Bar>
                <Bar
                  dataKey="target"
                  fill="rgba(255,255,255,0.05)"
                  radius={[8, 8, 0, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-10 rounded-[2.5rem] relative overflow-hidden group shadow-2xl shadow-blue-500/20">
          <div className="absolute top-0 right-0 p-12 opacity-10 blur-2xl bg-white rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
          <div className="relative z-10 h-full flex flex-col justify-center max-w-sm">
            <h3 className="text-3xl font-black text-white leading-tight mb-4 tracking-tighter">
              New Academic Session Management
            </h3>
            <p className="text-slate-100/70 mb-8 font-medium">
              Ready to enroll students for 2026? Use our new smart bulk importer
              to onboard students across classes instantly.
            </p>
            <button className="w-fit px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-base shadow-xl hover:bg-slate-100 transition-all hover:scale-105 active:scale-95">
              Get Started
            </button>
          </div>
          <div className="absolute -bottom-10 -right-10 opacity-20 group-hover:opacity-30 transition-all duration-700 pointer-events-none">
            <School size={200} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
