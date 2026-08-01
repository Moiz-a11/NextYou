"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import growthPath from "@/data/growthPath.json";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area,
} from "recharts";
import { TrendingUp, ArrowUp } from "lucide-react";

const skillsToShow = ["python", "machineLearning", "communication", "problemSolving", "systemDesign"];

const chartData = [
  { period: "30d Ago", ...Object.fromEntries(skillsToShow.map((k) => [k, (growthPath.timeline.past30Days as Record<string, number>)[k] ?? 0])) },
  { period: "Today", ...Object.fromEntries(skillsToShow.map((k) => [k, (growthPath.timeline.today as Record<string, number>)[k] ?? 0])) },
  { period: "Future", ...Object.fromEntries(skillsToShow.map((k) => [k, (growthPath.timeline.future as Record<string, number>)[k] ?? 0])) },
];

const skillLabels: Record<string, string> = {
  python: "Python",
  machineLearning: "ML",
  communication: "Comms",
  problemSolving: "Problem Solving",
  systemDesign: "Sys Design",
};

const lineColors = ["#2563EB", "#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

const overallData = [
  { month: "Jan", progress: 18 }, { month: "Feb", progress: 22 }, { month: "Mar", progress: 27 },
  { month: "Apr", progress: 28 }, { month: "May", progress: 31 }, { month: "Jun", progress: 34 },
  { month: "Jul (now)", progress: 34 }, { month: "Aug", progress: 40 }, { month: "Sep", progress: 48 },
  { month: "Oct", progress: 56 }, { month: "Nov", progress: 65 }, { month: "Dec", progress: 75 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-3 text-xs shadow-md">
        <p className="text-gray-500 mb-2 font-medium">{label}</p>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-gray-500">{skillLabels[p.dataKey] ?? p.dataKey}:</span>
            <span className="text-gray-900 font-bold">{p.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function EvolutionPage() {
  const { timeline } = growthPath;

  const skillCards = skillsToShow.map((skill) => ({
    skill,
    label: skillLabels[skill],
    past: (timeline.past30Days as Record<string, number>)[skill] ?? 0,
    now: (timeline.today as Record<string, number>)[skill] ?? 0,
    future: (timeline.future as Record<string, number>)[skill] ?? 0,
    gain: ((timeline.today as Record<string, number>)[skill] ?? 0) - ((timeline.past30Days as Record<string, number>)[skill] ?? 0),
  }));

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase mb-2">Growth Timeline</p>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Profile Evolution</h1>
          <p className="text-gray-400">Track your transformation from past to future</p>
        </motion.div>

        {/* Timeline indicator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-4 mb-8"
        >
          {["30 days ago", "→", "Today", "→", "Your Future"].map((label, i) => (
            label === "→" ? (
              <div key={i} className="flex-1 h-px bg-gray-200" />
            ) : (
              <div key={i} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border ${
                label === "Today"
                  ? "bg-blue-50 border-blue-200 text-blue-600"
                  : label === "Your Future"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                  : "bg-white border-gray-200 text-gray-400"
              }`}>
                {label === "Today" && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />}
                {label}
              </div>
            )
          ))}
        </motion.div>

        {/* Skill evolution cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {skillCards.map((s, i) => (
            <motion.div
              key={s.skill}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm"
            >
              <p className="text-xs text-gray-400 font-medium mb-3">{s.label}</p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">30d ago</span>
                  <span className="text-sm font-bold text-gray-400">{s.past}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-blue-600">Today</span>
                  <span className="text-sm font-bold text-gray-900">{s.now}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-emerald-600">Future</span>
                  <span className="text-sm font-bold text-emerald-600">{s.future}%</span>
                </div>
              </div>
              {s.gain > 0 && (
                <div className="mt-3 flex items-center gap-1 text-xs text-emerald-600">
                  <ArrowUp className="w-3 h-3" />
                  <span>+{s.gain}% gained</span>
                </div>
              )}
              <div className="mt-3 h-1 bg-gray-100 rounded-full overflow-hidden relative">
                <div className="absolute inset-y-0 left-0 rounded-full bg-emerald-100" style={{ width: `${s.future}%` }} />
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${s.now}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.08 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <h3 className="text-base font-semibold text-gray-900">Skill Trajectory</h3>
              <span className="text-xs text-gray-400 ml-auto">Past → Today → Future</span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="period" tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} domain={[0, 100]} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                {skillsToShow.map((skill, i) => (
                  <Line key={skill} type="monotone" dataKey={skill} stroke={lineColors[i]} strokeWidth={2} dot={{ fill: lineColors[i], r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
                ))}
              </LineChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-2">
              {skillsToShow.map((skill, i) => (
                <div key={skill} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: lineColors[i] }} />
                  <span className="text-xs text-gray-400">{skillLabels[skill]}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <h3 className="text-base font-semibold text-gray-900">Overall Progress</h3>
              <span className="text-xs text-gray-400 ml-auto">2026 Projection</span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={overallData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <defs>
                  <linearGradient id="progressGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} domain={[0, 100]} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "12px", fontSize: "12px" }} labelStyle={{ color: "#64748B" }} itemStyle={{ color: "#2563EB" }} />
                <Area type="monotone" dataKey="progress" stroke="#2563EB" strokeWidth={2} fill="url(#progressGrad)" dot={{ fill: "#2563EB", r: 3, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Growth milestones */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-6 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <h3 className="text-base font-semibold text-gray-900 mb-5">Upcoming Milestones</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {growthPath.gaps[0].milestones.map((m, i) => (
              <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold mb-3 ${
                  i === 0 ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-400"
                }`}>
                  {i + 1}
                </div>
                <p className="text-sm font-semibold text-gray-900 mb-1">{m.label}</p>
                <p className="text-xs text-blue-600">{m.targetLevel}% ML level</p>
                <p className="text-xs text-gray-400 mt-1">Week {m.timeWeeks}</p>
                {i === 0 && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    Current
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
