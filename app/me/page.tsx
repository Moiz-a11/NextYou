"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SkillBar from "@/components/SkillBar";
import userProfile from "@/data/userProfile.json";
import { User, Zap, Target, AlertCircle, Heart } from "lucide-react";

const skillColors: Record<string, "violet" | "blue" | "emerald" | "amber"> = {
  python: "violet",
  machineLearning: "blue",
  communication: "emerald",
  problemSolving: "amber",
  dataAnalysis: "blue",
  leadership: "violet",
  systemDesign: "emerald",
  webDevelopment: "amber",
};

const skillLabels: Record<string, string> = {
  python: "Python",
  machineLearning: "Machine Learning",
  communication: "Communication",
  problemSolving: "Problem Solving",
  dataAnalysis: "Data Analysis",
  leadership: "Leadership",
  systemDesign: "System Design",
  webDevelopment: "Web Development",
};

export default function MePage() {
  const { currentSelf, growthMetrics } = userProfile;

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-violet-600/6 rounded-full blur-[120px]" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase mb-2">Current Self</p>
          <h1 className="text-5xl font-black text-white mb-2">ME</h1>
          <p className="text-white/40">Understanding who you are today</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Identity card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass gradient-border rounded-2xl p-6"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-2xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{userProfile.name}</h2>
                  <p className="text-sm text-violet-400 font-medium">{currentSelf.identity}</p>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">{currentSelf.bio}</p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="grid grid-cols-2 gap-3"
            >
              {[
                { label: "Overall Progress", value: `${growthMetrics.overallProgress}%`, icon: "📊" },
                { label: "Day Streak", value: `${growthMetrics.streakDays}d`, icon: "🔥" },
                { label: "Tasks Done", value: growthMetrics.tasksCompleted, icon: "✅" },
                { label: "Hours Learned", value: growthMetrics.hoursLearned, icon: "⏱️" },
              ].map((stat, i) => (
                <div key={i} className="glass gradient-border rounded-xl p-4 text-center">
                  <div className="text-xl mb-1">{stat.icon}</div>
                  <div className="text-xl font-black text-white">{stat.value}</div>
                  <div className="text-xs text-white/35 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass gradient-border rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-4 h-4 text-pink-400" />
                <h3 className="text-sm font-semibold text-white">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentSelf.interests.map((interest) => (
                  <span key={interest} className="text-xs px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300">
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass gradient-border rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-4 h-4 text-violet-400" />
                <h3 className="text-base font-semibold text-white">Skills</h3>
                <span className="ml-auto text-xs text-white/30">Current proficiency</span>
              </div>
              <div className="space-y-4">
                {Object.entries(currentSelf.skills).map(([key, val], i) => (
                  <SkillBar
                    key={key}
                    skill={skillLabels[key] || key}
                    current={val}
                    delay={i * 0.07}
                    color={skillColors[key] || "violet"}
                  />
                ))}
              </div>
            </motion.div>

            {/* Strengths & Challenges */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Strengths */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass gradient-border rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <Target className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Strengths</h3>
                </div>
                <div className="space-y-2">
                  {currentSelf.strengths.map((s, i) => (
                    <motion.div
                      key={s}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + i * 0.06 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-sm text-white/70">{s}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Challenges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="glass gradient-border rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-lg bg-amber-500/20 flex items-center justify-center">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Challenges</h3>
                </div>
                <div className="space-y-2">
                  {currentSelf.challenges.map((c, i) => (
                    <motion.div
                      key={c}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.06 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span className="text-sm text-white/70">{c}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Habits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass gradient-border rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <User className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Current Habits</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {Object.entries(currentSelf.habits).map(([habit, active]) => (
                  <div
                    key={habit}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border ${
                      active
                        ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-300"
                        : "bg-white/3 border-white/8 text-white/25 line-through"
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${active ? "bg-emerald-400" : "bg-white/20"}`} />
                    {habit.replace(/([A-Z])/g, " $1").trim()}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
