"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SkillBar from "@/components/SkillBar";
import userProfile from "@/data/userProfile.json";
import { Star, ArrowRight, Target, Zap, Heart } from "lucide-react";

export default function IAmPage() {
  const { futureSelf } = userProfile;

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="text-emerald-600 text-xs font-semibold tracking-widest uppercase mb-2">Future Self</p>
          <h1 className="text-5xl font-black text-gray-900 mb-2">I AM</h1>
          <p className="text-gray-400">The person you are becoming</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Identity Card — hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:row-span-2 bg-emerald-600 rounded-3xl p-8 shadow-lg flex flex-col"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium w-fit mb-8">
              <Star className="w-3 h-3 fill-white text-white" />
              Future Identity
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-5xl font-black text-white mb-2">{futureSelf.identity}</h2>
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-0.5 bg-white/40 rounded-full" />
                <span className="text-emerald-100 text-sm font-medium">In {futureSelf.timeline}</span>
              </div>

              <div className="space-y-3">
                {futureSelf.goals.map((goal, i) => (
                  <motion.div
                    key={goal}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-white flex-shrink-0" />
                    <span className="text-white/90 text-sm font-medium">{goal}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Values */}
            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-xs text-white/60 mb-3 uppercase tracking-wider">Core Values</p>
              <div className="flex flex-wrap gap-2">
                {futureSelf.values.map((v) => (
                  <span key={v} className="text-xs px-2.5 py-1 rounded-full bg-white/15 text-white border border-white/20">
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Target Skills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-5">
              <Zap className="w-4 h-4 text-emerald-600" />
              <h3 className="text-base font-semibold text-gray-900">Target Skills</h3>
              <span className="ml-auto text-xs text-gray-400">Where you need to be</span>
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-5">
              <Heart className="w-4 h-4 text-pink-500" />
              <h3 className="text-base font-semibold text-gray-900">Aspirations</h3>
            </div>
            <div className="space-y-3">
              {futureSelf.aspirations.map((a, i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <div className="w-7 h-7 rounded-lg bg-pink-50 flex items-center justify-center flex-shrink-0">
                    <Target className="w-3.5 h-3.5 text-pink-500" />
                  </div>
                  <span className="text-sm text-gray-700">{a}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100">
              <a
                href="/analysis"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium hover:bg-emerald-100 transition-all"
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
