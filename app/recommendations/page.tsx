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
  Critical: "bg-red-50 text-red-500 border-red-100",
  High: "bg-amber-50 text-amber-600 border-amber-100",
  Medium: "bg-blue-50 text-blue-600 border-blue-100",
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
    <div className="min-h-screen bg-[#FAFBFC]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase mb-2">AI Curator</p>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Your Personalized Path</h1>
          <p className="text-gray-400">Every resource selected by AI to close your exact growth gaps</p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2 flex-wrap mb-8"
        >
          {resourcesData.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-gray-500 border-gray-200 hover:text-blue-600 hover:border-blue-200 shadow-sm"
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
        <div className="grid md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((rec, i) => (
              <motion.div
                key={rec.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all group shadow-sm"
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl flex-shrink-0">
                      {typeEmojis[rec.type] || "📌"}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs text-gray-400">{rec.type}</span>
                        {rec.verified && (
                          <span className="text-xs text-emerald-600">✓ Verified</span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 leading-tight">{rec.title}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">{rec.author}</p>
                    </div>
                  </div>
                  <span className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium ${impactColors[rec.impact]}`}>
                    {rec.impact}
                  </span>
                </div>

                {/* Why recommended */}
                <div className="mb-4 p-3 rounded-xl bg-blue-50 border border-blue-100">
                  <p className="text-xs text-blue-400 mb-1 uppercase tracking-wider">Why recommended</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{rec.why}</p>
                </div>

                {/* Details grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {[
                    { label: "Goal Connected", value: rec.goalConnected },
                    { label: "Gap Solved", value: rec.gapSolved },
                    { label: "Expected Impact", value: rec.expectedProgress, highlight: true },
                    { label: "Duration", value: rec.duration },
                  ].map((d) => (
                    <div key={d.label} className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                      <p className="text-xs text-gray-400 mb-0.5">{d.label}</p>
                      <p className={`text-xs font-medium ${d.highlight ? "text-emerald-600" : "text-gray-700"}`}>{d.value}</p>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {rec.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200 text-gray-500">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-3 text-xs text-gray-400">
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
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-sm"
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
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-4">🔍</p>
            <p>No resources in this category yet.</p>
          </div>
        )}
      </main>
    </div>
  );
}
