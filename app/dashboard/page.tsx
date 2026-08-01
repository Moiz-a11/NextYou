"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SkillBar from "@/components/SkillBar";
import userProfile from "@/data/userProfile.json";
import growthPath from "@/data/growthPath.json";
import { ArrowRight, Zap, TrendingUp, Target, BookOpen, ChevronRight, Flame, Clock } from "lucide-react";

export default function DashboardPage() {
  const { currentSelf, futureSelf, growthMetrics } = userProfile;
  const gaps = growthPath.gaps.slice(0, 4);
  const todayFocus = growthPath.todayFocus;

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/6 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-violet-400" />
            <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase">NEXTYOU Command Center</p>
          </div>
          <h1 className="text-3xl font-black text-white">
            Welcome back, <span className="gradient-text">{userProfile.name}</span>
          </h1>
          <p className="text-white/40 text-sm mt-1">Your AI-powered growth dashboard</p>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Overall Progress", value: `${growthMetrics.overallProgress}%`, icon: TrendingUp, color: "violet", sub: "+5% this week" },
            { label: "Day Streak", value: `${growthMetrics.streakDays}d`, icon: Flame, color: "amber", sub: "Keep it going!" },
            { label: "Tasks Done", value: `${growthMetrics.tasksCompleted}`, icon: Target, color: "emerald", sub: "This month" },
            { label: "Hours Learned", value: `${growthMetrics.hoursLearned}h`, icon: Clock, color: "blue", sub: "Total" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            const iconColors: Record<string, string> = {
              violet: "text-violet-400 bg-violet-500/15",
              amber: "text-amber-400 bg-amber-500/15",
              emerald: "text-emerald-400 bg-emerald-500/15",
              blue: "text-blue-400 bg-blue-500/15",
            };
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass gradient-border rounded-2xl p-5"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${iconColors[stat.color]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <p className="text-xs text-white/50 font-medium mt-0.5">{stat.label}</p>
                <p className="text-xs text-white/25 mt-1">{stat.sub}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Me vs I AM */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* ME Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass gradient-border rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-violet-400 font-medium uppercase tracking-wider">Current Self</p>
                    <h3 className="text-xl font-black text-white">ME</h3>
                  </div>
                  <Link href="/me" className="text-xs text-white/30 hover:text-white/60 transition-colors flex items-center gap-1">
                    View <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-white/60 font-medium">{currentSelf.identity}</p>
                  <div className="space-y-3">
                    {[
                      { label: "Python", val: currentSelf.skills.python },
                      { label: "Machine Learning", val: currentSelf.skills.machineLearning },
                      { label: "Communication", val: currentSelf.skills.communication },
                    ].map((s, i) => (
                      <SkillBar key={s.label} skill={s.label} current={s.val} delay={0.3 + i * 0.07} color="violet" />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* I AM Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="relative rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-teal-900/20" />
                <div className="absolute inset-0 glass" />
                <div className="relative p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs text-emerald-400 font-medium uppercase tracking-wider">Future Self</p>
                      <h3 className="text-xl font-black text-white">I AM</h3>
                    </div>
                    <Link href="/iam" className="text-xs text-white/30 hover:text-white/60 transition-colors flex items-center gap-1">
                      View <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <p className="text-lg font-bold gradient-text mb-3">{futureSelf.identity}</p>
                  <div className="space-y-2">
                    {futureSelf.goals.slice(0, 3).map((goal) => (
                      <div key={goal} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                        <span className="text-xs text-white/65">{goal}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-emerald-400/70 mt-3">Timeline: {futureSelf.timeline}</p>
                </div>
              </motion.div>
            </div>

            {/* Growth Gap table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass gradient-border rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider mb-0.5">Gap Analysis</p>
                  <h3 className="text-base font-semibold text-white">Growth Gap</h3>
                </div>
                <Link href="/analysis" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
                  Full Analysis <ChevronRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="space-y-4">
                {gaps.map((gap, i) => (
                  <motion.div
                    key={gap.skill}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.07 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/70 font-medium">{gap.skill}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white/40">{gap.current}%</span>
                        <ArrowRight className="w-3 h-3 text-white/20" />
                        <span className="text-emerald-400">{gap.target}%</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          gap.priority === "Critical"
                            ? "bg-red-500/15 text-red-400"
                            : gap.priority === "High"
                            ? "bg-amber-500/15 text-amber-400"
                            : "bg-blue-500/15 text-blue-400"
                        }`}>
                          {gap.priority}
                        </span>
                      </div>
                    </div>
                    {/* Dual progress bar */}
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden relative">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-emerald-500/20"
                        style={{ width: `${gap.target}%` }}
                      />
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-600 to-violet-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${gap.current}%` }}
                        transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                      />
                    </div>
                    <p className="text-xs text-white/25">Gap: <span className="text-amber-400">{gap.gap}%</span> · Est. {gap.estimatedTime}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Today's Focus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="relative rounded-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 to-indigo-900/30" />
              <div className="absolute inset-0 glass" />
              <div className="relative p-5">
                <p className="text-xs text-violet-400 font-semibold uppercase tracking-wider mb-1">Today's Focus</p>
                <h3 className="text-sm font-bold text-white mb-3">{todayFocus.task}</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{todayFocus.estimatedTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{todayFocus.resource}</span>
                  </div>
                </div>

                <p className="text-xs text-white/35 leading-relaxed mb-4 border-t border-white/6 pt-3">
                  {todayFocus.why}
                </p>

                <Link
                  href="/recommendations"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-violet-600/30 border border-violet-500/30 text-violet-300 text-xs font-medium hover:bg-violet-600/40 transition-all"
                >
                  Start Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>

            {/* Personal Path preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass gradient-border rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white">Personal Path</h3>
                <Link href="/recommendations" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
                  All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {growthPath.weeklyFocus.map((week, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/3 border border-white/5">
                    <div className="w-7 h-7 rounded-lg bg-violet-500/15 flex items-center justify-center text-xs font-bold text-violet-400 flex-shrink-0">
                      W{week.week}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white/80 truncate">{week.focus}</p>
                      <p className="text-xs text-white/30">{week.tasks.length} tasks</p>
                    </div>
                    {i === 0 && <div className="w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick nav */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="glass gradient-border rounded-2xl p-4"
            >
              <p className="text-xs text-white/30 uppercase tracking-wider mb-3">Quick Access</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/me", label: "Current Self", emoji: "👤" },
                  { href: "/iam", label: "Future Self", emoji: "⭐" },
                  { href: "/recommendations", label: "Resources", emoji: "🎯" },
                  { href: "/evolution", label: "Evolution", emoji: "📈" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/3 border border-white/6 hover:bg-white/6 hover:border-white/10 transition-all"
                  >
                    <span className="text-sm">{item.emoji}</span>
                    <span className="text-xs text-white/60 font-medium">{item.label}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
