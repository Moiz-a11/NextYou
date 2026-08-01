"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import resourcesData from "@/data/resources.json";
import { ArrowRight, Star, Clock, Zap, BookOpen, Video, Users, Calendar, Wrench, ExternalLink } from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  All: <Zap className="w-3.5 h-3.5" />,
  Videos: <Video className="w-3.5 h-3.5" />,
  Books: <BookOpen className="w-3.5 h-3.5" />,
  Projects: <Wrench className="w-3.5 h-3.5" />,
  Experts: <Users className="w-3.5 h-3.5" />,
  Events: <Calendar className="w-3.5 h-3.5" />,
};

const impactColors: Record<string, string> = {
  Critical: "bg-red-500/15 text-red-400 border-red-500/20",
  High: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Medium: "bg-blue-500/15 text-blue-400 border-blue-500/20",
};

const typeEmojis: Record<string, string> = {
  Course: "🎓",
  Book: "📚",
  Project: "⚙️",
  Event: "📅",
  Expert: "🧑‍💼",
};

export default function RecommendationsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const recommendations = resourcesData.recommendations;

  const filtered =
    activeCategory === "All"
      ? recommendations
      : recommendations.filter((r) => r.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-violet-600/6 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-blue-600/4 rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase mb-2">AI Curator</p>
          <h1 className="text-4xl font-black text-white mb-2">Your Personalized Path</h1>
          <p className="text-white/40">Every resource selected by AI to close your exact growth gaps</p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2 flex-wrap mb-8"
        >
          {resourcesData.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-violet-600 text-white"
                  : "glass border border-white/8 text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              {categoryIcons[cat]}
              {cat}
              {activeCategory === cat && (
                <span className="ml-1 text-xs bg-white/20 px-1.5 py-0.5 rounded-full">
                  {filtered.length}
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((rec, i) => (
              <motion.div
                key={rec.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.06 }}
                className="glass gradient-border rounded-2xl p-6 hover:bg-white/5 transition-all group"
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-xl flex-shrink-0">
                      {typeEmojis[rec.type] || "📌"}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs text-white/35">{rec.type}</span>
                        {rec.verified && (
                          <span className="text-xs text-emerald-400">✓ Verified</span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-white leading-tight">{rec.title}</h3>
                      <p className="text-xs text-white/40 mt-0.5">{rec.author}</p>
                    </div>
                  </div>
                  <span className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium ${impactColors[rec.impact]}`}>
                    {rec.impact}
                  </span>
                </div>

                {/* Why recommended */}
                <div className="mb-4 p-3 rounded-xl bg-violet-500/5 border border-violet-500/15">
                  <p className="text-xs text-white/35 mb-1 uppercase tracking-wider">Why recommended</p>
                  <p className="text-xs text-white/65 leading-relaxed">{rec.why}</p>
                </div>

                {/* Details grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="p-2.5 rounded-xl bg-white/3 border border-white/6">
                    <p className="text-xs text-white/30 mb-0.5">Goal Connected</p>
                    <p className="text-xs font-medium text-white/80">{rec.goalConnected}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/3 border border-white/6">
                    <p className="text-xs text-white/30 mb-0.5">Gap Solved</p>
                    <p className="text-xs font-medium text-white/80">{rec.gapSolved}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/3 border border-white/6">
                    <p className="text-xs text-white/30 mb-0.5">Expected Impact</p>
                    <p className="text-xs font-medium text-emerald-400">{rec.expectedProgress}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/3 border border-white/6">
                    <p className="text-xs text-white/30 mb-0.5">Duration</p>
                    <p className="text-xs font-medium text-white/80">{rec.duration}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {rec.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-white/40">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-between pt-3 border-t border-white/6">
                  <div className="flex items-center gap-3 text-xs text-white/30">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{rec.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{rec.duration}</span>
                    </div>
                  </div>
                  <a
                    href={rec.url}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300 text-xs font-semibold hover:bg-violet-600/30 transition-all group-hover:border-violet-500/50"
                  >
                    Start
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/25">
            <p className="text-4xl mb-4">🔍</p>
            <p>No resources in this category yet.</p>
          </div>
        )}
      </main>
    </div>
  );
}
