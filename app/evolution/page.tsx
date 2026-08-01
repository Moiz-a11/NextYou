"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import growthPath from "@/data/growthPath.json";
import userProfile from "@/data/userProfile.json";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area,
} from "recharts";
import { TrendingUp, ArrowUp } from "lucide-react";

// Build chart data from timeline
const skillsToShow = ["python", "machineLearning", "communication", "problemSolving", "systemDesign"];

const chartData = [
  {
    period: "30d Ago",
    ...Object.fromEntries(skillsToShow.map((k) => [k, (growthPath.timeline.past30Days as Record<string, number>)[k] ?? 0])),
  },
  {
    period: "Today",
    ...Object.fromEntries(skillsToShow.map((k) => [k, (growthPath.timeline.today as Record<string, number>)[k] ?? 0])),
  },
  {
    period: "Future",
    ...Object.fromEntries(skillsToShow.map((k) => [k, (growthPath.timeline.future as Record<string, number>)[k] ?? 0])),
  },
];

const skillLabels: Record<string, string> = {
  python: "Python",
  machineLearning: "ML",
  communication: "Comms",
  problemSolving: "Problem Solving",
  systemDesign: "Sys Design",
};

const lineColors = ["#7c3aed", "#3b82f6", "#10b981", "#f59e0b", "#ec4899"];

// Overall progress over time (mock monthly data)
const overallData = [
  { month: "Jan", progress: 18 },
  { month: "Feb", progress: 22 },
  { month: "Mar", progress: 27 },
  { month: "Apr", progress: 28 },
  { month: "May", progress: 31 },
  { month: "Jun", progress: 34 },
  { month: "Jul (now)", progress: 34 },
  { month: "Aug", progress: 40 },
  { month: "Sep", progress: 48 },
  { month: "Oct", progress: 56 },
  { month: "Nov", progress: 65 },
  { month: "Dec", progress: 75 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass border border-white/10 rounded-xl p-3 text-xs">
        <p className="text-white/60 mb-2 font-medium">{label}</p>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-white/70">{skillLabels[p.dataKey] ?? p.dataKey}:</span>
            <span className="text-white font-bold">{p.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function EvolutionPage() {
  const { timeline } = growthPath;

  // Skill growth cards
  const skillCards = skillsToShow.map((skill) => ({
    skill,
    label: skillLabels[skill],
    past: (timeline.past30Days as Record<string, number>)[skill] ?? 0,
    now: (timeline.today as Record<string, number>)[skill] ?? 0,
    future: (timeline.future as Record<string, number>)[skill] ?? 0,
    gain: ((timeline.today as Record<string, number>)[skill] ?? 0) - ((timeline.past30Days as Record<string, number>)[skill] ?? 0),
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-600/4 rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase mb-2">Growth Timeline</p>
          <h1 className="text-4xl font-black text-white mb-2">Profile Evolution</h1>
          <p className="text-white/40">Track your transformation from past to future</p>
        </motion.div>

        {/* Timeline indicator */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-4 mb-8"
        >
          {["30 days ago", "→", "Today", "→", "Your Future"].map((label, i) => (
            label === "→" ? (
              <div key={i} className="flex-1 h-px bg-gradient-to-r from-white/10 to-white/5" />
            ) : (
              <div key={i} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium ${
                label === "Today"
                  ? "bg-violet-600/20 border border-violet-500/30 text-violet-300"
                  : label === "Your Future"
                  ? "bg-emerald-600/10 border border-emerald-500/20 text-emerald-400"
                  : "glass border border-white/8 text-white/40"
              }`}>
                {label === "Today" && <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />}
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className="glass gradient-border rounded-2xl p-4"
            >
              <p className="text-xs text-white/40 font-medium mb-3">{s.label}</p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-white/30">30d ago</span>
                  <span className="text-sm font-bold text-white/60">{s.past}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-violet-400">Today</span>
                  <span className="text-sm font-bold text-white">{s.now}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-emerald-400">Future</span>
                  <span className="text-sm font-bold text-emerald-400">{s.future}%</span>
                </div>
              </div>
              {s.gain > 0 && (
                <div className="mt-3 flex items-center gap-1 text-xs text-emerald-400">
                  <ArrowUp className="w-3 h-3" />
                  <span>+{s.gain}% gained</span>
                </div>
              )}
              {/* Mini bar */}
              <div className="mt-3 h-1 bg-white/5 rounded-full overflow-hidden relative">
                <div className="absolute inset-y-0 left-0 rounded-full bg-emerald-500/25" style={{ width: `${s.future}%` }} />
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-violet-500"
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
          {/* Multi-skill chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass gradient-border rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-4 h-4 text-violet-400" />
              <h3 className="text-base font-semibold text-white">Skill Trajectory</h3>
              <span className="text-xs text-white/30 ml-auto">Past → Today → Future</span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="period" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} domain={[0, 100]} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                {skillsToShow.map((skill, i) => (
                  <Line
                    key={skill}
                    type="monotone"
                    dataKey={skill}
                    stroke={lineColors[i]}
                    strokeWidth={2}
                    dot={{ fill: lineColors[i], r: 4, strokeWidth: 0 }}
                    activeDot={{ r: 6 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
            {/* Legend */}
            <div className="flex flex-wrap gap-3 mt-2">
              {skillsToShow.map((skill, i) => (
                <div key={skill} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: lineColors[i] }} />
                  <span className="text-xs text-white/40">{skillLabels[skill]}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Overall progress chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="glass gradient-border rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h3 className="text-base font-semibold text-white">Overall Progress</h3>
              <span className="text-xs text-white/30 ml-auto">2026 Projection</span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={overallData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <defs>
                  <linearGradient id="progressGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} domain={[0, 100]} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "rgba(15,15,26,0.95)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: "12px", fontSize: "12px" }}
                  labelStyle={{ color: "rgba(255,255,255,0.6)" }}
                  itemStyle={{ color: "#a78bfa" }}
                />
                <Area type="monotone" dataKey="progress" stroke="#7c3aed" strokeWidth={2} fill="url(#progressGrad)" dot={{ fill: "#7c3aed", r: 3, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Growth milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-6 glass gradient-border rounded-2xl p-6"
        >
          <h3 className="text-base font-semibold text-white mb-5">Upcoming Milestones</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {growthPath.gaps[0].milestones.map((m, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/3 border border-white/6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-violet-500/5 rounded-full blur-2xl" />
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold mb-3 ${
                  i === 0 ? "bg-violet-500/25 text-violet-300" : "bg-white/5 text-white/30"
                }`}>
                  {i + 1}
                </div>
                <p className="text-sm font-semibold text-white mb-1">{m.label}</p>
                <p className="text-xs text-violet-400">{m.targetLevel}% ML level</p>
                <p className="text-xs text-white/30 mt-1">Week {m.timeWeeks}</p>
                {i === 0 && (
                  <div className="mt-2 inline-flex items-center gap-1 text-xs text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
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
