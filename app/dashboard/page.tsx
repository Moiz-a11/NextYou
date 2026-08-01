"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import SkillBar from "@/components/SkillBar";
import growthPath from "@/data/growthPath.json";
import { getDashboard, getUser, clearAuth, type DashboardResponse } from "@/lib/api";
import { ArrowRight, Zap, TrendingUp, Target, BookOpen, ChevronRight, Flame, Clock, Loader2, LogOut } from "lucide-react";

// Static fallback data for users not logged in or without a profile
import userProfile from "@/data/userProfile.json";

export default function DashboardPage() {
  const router = useRouter();
  const [dashData, setDashData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const user = typeof window !== "undefined" ? getUser() : null;

  const gaps = growthPath.gaps.slice(0, 4);
  const todayFocus = growthPath.todayFocus;

  // Displayed name — real user if logged in, else demo data
  const displayName = user?.name || userProfile.name;

  // Skills shown in ME card — use static data as growth data isn't in dashboard API
  const { currentSelf, futureSelf, growthMetrics } = userProfile;

  useEffect(() => {
    if (!user) {
      // Not logged in — show demo data
      setLoading(false);
      return;
    }
    getDashboard(user.id)
      .then((data) => setDashData(data))
      .catch(() => {
        // Profile not found (user hasn't done onboarding yet) — show demo data
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    clearAuth();
    router.push("/");
  };

  // Roadmap from API or static fallback
  const roadmap = dashData?.roadmap || [
    { step: 1, title: "Complete Onboarding", description: "Set up your profile and goals", status: "completed" },
    { step: 2, title: "Start Learning Journey", description: "Begin with recommended courses", status: "in_progress" },
    { step: 3, title: "Build First Project", description: "Apply knowledge to a real project", status: "pending" },
  ];

  // Recommendations from API or static fallback
  const recommendations = dashData?.recommendations || [
    { title: "ML Specialization", description: "Start with Andrew Ng's course", type: "course" },
    { title: "Daily Coding Practice", description: "30 minutes every day", type: "habit" },
    { title: "Join AI Community", description: "Connect with learners", type: "community" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-[#2563EB] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-blue-600" />
              <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase">NEXTYOU Command Center</p>
            </div>
            <h1 className="text-3xl font-black text-gray-900">
              Welcome back, <span className="gradient-text">{displayName}</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">Your AI-powered growth dashboard</p>
          </div>
          {user && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-red-500 hover:bg-red-50 border border-transparent hover:border-red-100 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          )}
        </motion.div>

        {/* Onboarding prompt if user is logged in but has no profile */}
        {user && !dashData && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-800">Complete your profile to get personalized recommendations</p>
              <p className="text-xs text-blue-600 mt-0.5">The AI needs to understand your goals first</p>
            </div>
            <Link href="/discovery"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors flex-shrink-0 ml-4">
              Start Discovery <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Overall Progress", value: `${growthMetrics.overallProgress}%`, icon: TrendingUp, color: "blue", sub: "+5% this week" },
            { label: "Day Streak", value: `${growthMetrics.streakDays}d`, icon: Flame, color: "amber", sub: "Keep it going!" },
            { label: "Tasks Done", value: `${growthMetrics.tasksCompleted}`, icon: Target, color: "emerald", sub: "This month" },
            { label: "Hours Learned", value: `${growthMetrics.hoursLearned}h`, icon: Clock, color: "indigo", sub: "Total" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            const iconColors: Record<string, string> = {
              blue: "text-blue-600 bg-blue-50",
              amber: "text-amber-500 bg-amber-50",
              emerald: "text-emerald-600 bg-emerald-50",
              indigo: "text-indigo-600 bg-indigo-50",
            };
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${iconColors[stat.color]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5">{stat.label}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.sub}</p>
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
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-blue-600 font-medium uppercase tracking-wider">Current Self</p>
                    <h3 className="text-xl font-black text-gray-900">ME</h3>
                  </div>
                  <Link href="/me" className="text-xs text-gray-400 hover:text-blue-600 transition-colors flex items-center gap-1">
                    View <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <p className="text-sm text-gray-500 font-medium mb-3">
                  {dashData?.profile?.current_self?.[0] || currentSelf.identity}
                </p>
                <div className="space-y-3">
                  {[
                    { label: "Python", val: currentSelf.skills.python },
                    { label: "Machine Learning", val: currentSelf.skills.machineLearning },
                    { label: "Communication", val: currentSelf.skills.communication },
                  ].map((s, i) => (
                    <SkillBar key={s.label} skill={s.label} current={s.val} delay={0.3 + i * 0.07} color="blue" />
                  ))}
                </div>
              </motion.div>

              {/* I AM Card */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-emerald-600 font-medium uppercase tracking-wider">Future Self</p>
                    <h3 className="text-xl font-black text-gray-900">I AM</h3>
                  </div>
                  <Link href="/iam" className="text-xs text-gray-400 hover:text-emerald-600 transition-colors flex items-center gap-1">
                    View <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <p className="text-lg font-bold gradient-text mb-3">
                  {dashData?.profile?.future_self?.[0] || futureSelf.identity}
                </p>
                <div className="space-y-2">
                  {(dashData?.profile?.goals || futureSelf.goals).slice(0, 3).map((goal) => (
                    <div key={goal} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                      <span className="text-xs text-gray-600">{goal}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-emerald-600 mt-3">Timeline: {futureSelf.timeline}</p>
              </motion.div>
            </div>

            {/* Growth Gap */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Gap Analysis</p>
                  <h3 className="text-base font-semibold text-gray-900">Growth Gap</h3>
                </div>
                <Link href="/analysis" className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  Full Analysis <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-4">
                {gaps.map((gap, i) => (
                  <motion.div key={gap.skill} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.07 }} className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-700 font-medium">{gap.skill}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">{gap.current}%</span>
                        <ArrowRight className="w-3 h-3 text-gray-300" />
                        <span className="text-emerald-600">{gap.target}%</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          gap.priority === "Critical" ? "bg-red-50 text-red-500 border border-red-100"
                          : gap.priority === "High" ? "bg-amber-50 text-amber-600 border border-amber-100"
                          : "bg-blue-50 text-blue-600 border border-blue-100"
                        }`}>{gap.priority}</span>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden relative">
                      <div className="absolute inset-y-0 left-0 rounded-full bg-emerald-100" style={{ width: `${gap.target}%` }} />
                      <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-600 to-blue-400"
                        initial={{ width: 0 }} animate={{ width: `${gap.current}%` }}
                        transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: "easeOut" }} />
                    </div>
                    <p className="text-xs text-gray-400">Gap: <span className="text-amber-500 font-medium">{gap.gap}%</span> · Est. {gap.estimatedTime}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Roadmap from API */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-semibold text-gray-900 mb-4">Your Roadmap</h3>
              <div className="space-y-3">
                {roadmap.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      item.status === "completed" ? "bg-emerald-100 text-emerald-700"
                      : item.status === "in_progress" ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-400"
                    }`}>{item.step}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800">{item.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${
                      item.status === "completed" ? "bg-emerald-50 text-emerald-600"
                      : item.status === "in_progress" ? "bg-blue-50 text-blue-600"
                      : "bg-gray-100 text-gray-400"
                    }`}>{item.status.replace("_", " ")}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Today's Focus */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="bg-blue-600 rounded-2xl p-5 shadow-md">
              <p className="text-xs text-blue-200 font-semibold uppercase tracking-wider mb-1">Today's Focus</p>
              <h3 className="text-sm font-bold text-white mb-3">{todayFocus.task}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-blue-200">
                  <Clock className="w-3.5 h-3.5" /><span>{todayFocus.estimatedTime}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-200">
                  <BookOpen className="w-3.5 h-3.5" /><span>{todayFocus.resource}</span>
                </div>
              </div>
              <p className="text-xs text-blue-100 leading-relaxed mb-4 border-t border-blue-500 pt-3">{todayFocus.why}</p>
              <Link href="/recommendations"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-all">
                Start Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            {/* AI Recommendations from API */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">AI Recommendations</h3>
                <Link href="/recommendations" className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-sm flex-shrink-0">
                      {rec.type === "book" ? "📚" : rec.type === "video" ? "🎥" : rec.type === "podcast" ? "🎙️" : "🎯"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-800 truncate">{rec.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{rec.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick nav */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
              className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">Quick Access</p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/me", label: "Current Self", emoji: "👤" },
                  { href: "/iam", label: "Future Self", emoji: "⭐" },
                  { href: "/recommendations", label: "Resources", emoji: "🎯" },
                  { href: "/evolution", label: "Evolution", emoji: "📈" },
                ].map((item) => (
                  <Link key={item.href} href={item.href}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100 hover:bg-blue-50 hover:border-blue-100 transition-all">
                    <span className="text-sm">{item.emoji}</span>
                    <span className="text-xs text-gray-600 font-medium">{item.label}</span>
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
