"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SkillBar from "@/components/SkillBar";
import userProfile from "@/data/userProfile.json";
import { Star, ArrowRight, Target, Zap, Heart } from "lucide-react";

export default function IAmPage() {
  const { futureSelf } = userProfile;

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-2">Future Self</p>
          <h1 className="text-5xl font-black text-white mb-2">I AM</h1>
          <p className="text-white/40">The person you are becoming</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Identity Card — hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:row-span-2 relative rounded-3xl overflow-hidden"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-teal-900/20 to-blue-900/20" />
            <div className="absolute inset-0 glass" />
            {/* Decorative orb */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[60px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px]" />

            <div className="relative p-8 h-full flex flex-col">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium w-fit mb-8">
                <Star className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                Future Identity
              </div>

              {/* Identity */}
              <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-6xl font-black mb-2">
                  <span className="gradient-text">{futureSelf.identity}</span>
                </h2>
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-8 h-0.5 bg-emerald-500/50 rounded-full" />
                  <span className="text-emerald-400 text-sm font-medium">In {futureSelf.timeline}</span>
                </div>

                {/* Goals */}
                <div className="space-y-3">
                  {futureSelf.goals.map((goal, i) => (
                    <motion.div
                      key={goal}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span className="text-white/80 text-sm font-medium">{goal}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Values */}
              <div className="mt-8 pt-6 border-t border-white/8">
                <p className="text-xs text-white/30 mb-3 uppercase tracking-wider">Core Values</p>
                <div className="flex flex-wrap gap-2">
                  {futureSelf.values.map((v) => (
                    <span key={v} className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Target Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass gradient-border rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Zap className="w-4 h-4 text-emerald-400" />
              <h3 className="text-base font-semibold text-white">Target Skills</h3>
              <span className="ml-auto text-xs text-white/30">Where you need to be</span>
            </div>
            <div className="space-y-4">
              {Object.entries(futureSelf.desiredSkills).map(([key, val], i) => (
                <SkillBar
                  key={key}
                  skill={key.replace(/([A-Z])/g, " $1").trim()}
                  current={val}
                  delay={i * 0.07}
                  color="emerald"
                />
              ))}
            </div>
          </motion.div>

          {/* Aspirations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass gradient-border rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Heart className="w-4 h-4 text-pink-400" />
              <h3 className="text-base font-semibold text-white">Aspirations</h3>
            </div>
            <div className="space-y-3">
              {futureSelf.aspirations.map((a, i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/6"
                >
                  <div className="w-7 h-7 rounded-lg bg-pink-500/15 flex items-center justify-center flex-shrink-0">
                    <Target className="w-3.5 h-3.5 text-pink-400" />
                  </div>
                  <span className="text-sm text-white/75">{a}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-white/6">
              <a
                href="/analysis"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-sm font-medium hover:bg-emerald-600/30 transition-all"
              >
                See your growth gap
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
