"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const steps = [
  { id: 1, label: "Understanding Current Self...", detail: "Analyzing skills, habits, and identity patterns", duration: 2200 },
  { id: 2, label: "Analyzing Aspirations...", detail: "Mapping your future identity and goals", duration: 1900 },
  { id: 3, label: "Finding Growth Gaps...", detail: "Calculating skill delta between now and your future self", duration: 2400 },
  { id: 4, label: "Creating Personal Roadmap...", detail: "Structuring your learning journey by priority", duration: 2100 },
  { id: 5, label: "Curating Recommendations...", detail: "Matching resources to your exact growth gaps", duration: 1800 },
];

const insights = [
  { label: "Biggest Gap", value: "Machine Learning", sub: "70% away from target" },
  { label: "Timeline", value: "~8 Months", sub: "To AI Engineer level" },
  { label: "Priority Focus", value: "ML Foundations", sub: "Start here first" },
  { label: "Readiness Score", value: "68%", sub: "Strong Python base helps" },
];

export default function AnalysisPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let totalDelay = 0;
    steps.forEach((step, i) => {
      setTimeout(() => { setCurrentStep(i); }, totalDelay);
      totalDelay += step.duration;
      setTimeout(() => { setCompleted((prev) => [...prev, step.id]); }, totalDelay - 300);
    });
    setTimeout(() => { setDone(true); }, totalDelay + 400);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase mb-2">AI Analysis</p>
          <h1 className="text-4xl font-black text-gray-900 mb-3">Understanding Your Growth Gap</h1>
          <p className="text-gray-400">Watch as AI maps your transformation journey in real-time</p>
        </motion.div>

        {/* Central AI visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="relative w-48 h-48">
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute inset-0 rounded-full border border-blue-200"
                animate={{ scale: [1, 1 + ring * 0.08, 1], opacity: [0.6, 0.2, 0.6] }}
                transition={{ repeat: Infinity, duration: 2 + ring * 0.5, delay: ring * 0.3 }}
                style={{ margin: `${ring * 16}px` }}
              />
            ))}
            <motion.div
              className="absolute inset-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg"
              animate={{ rotate: done ? 0 : 360 }}
              transition={{ repeat: done ? 0 : Infinity, duration: 4, ease: "linear" }}
            >
              <span className="text-3xl">{done ? "✨" : "🧠"}</span>
            </motion.div>
            {!done && [0, 120, 240].map((deg, i) => (
              <motion.div
                key={i}
                className="absolute w-2.5 h-2.5 rounded-full bg-blue-500"
                style={{ top: "50%", left: "50%", marginTop: "-5px", marginLeft: "-5px" }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3, delay: i * 0.3, ease: "linear" }}
                initial={{ rotate: deg, translateX: 72 }}
              />
            ))}
          </div>
        </motion.div>

        {/* Steps */}
        <div className="space-y-4 mb-10">
          {steps.map((step, i) => {
            const isActive = currentStep === i && !completed.includes(step.id);
            const isDone = completed.includes(step.id);

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: currentStep >= i ? 1 : 0.3, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                  isActive ? "bg-blue-50 border-blue-200 shadow-sm" : "bg-white border-gray-200"
                }`}
              >
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  ) : isActive ? (
                    <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-gray-200" />
                  )}
                </div>

                <div className="flex-1">
                  <p className={`text-sm font-semibold ${isDone ? "text-gray-500" : isActive ? "text-gray-900" : "text-gray-300"}`}>
                    {step.label}
                  </p>
                  {(isActive || isDone) && (
                    <p className="text-xs text-gray-400 mt-0.5">{step.detail}</p>
                  )}
                </div>

                {isActive && (
                  <div className="w-24 h-1 bg-blue-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-blue-600 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: step.duration / 1000 - 0.3, ease: "linear" }}
                    />
                  </div>
                )}
                {isDone && <CheckCircle2 className="w-4 h-4 text-gray-300" />}
              </motion.div>
            );
          })}
        </div>

        {/* Results */}
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Analysis Results</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {insights.map((insight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm"
                    >
                      <p className="text-xs text-gray-400 mb-1">{insight.label}</p>
                      <p className="text-base font-black text-gray-900">{insight.value}</p>
                      <p className="text-xs text-blue-600 mt-0.5">{insight.sub}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-gray-900 mb-3">AI Summary</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  You have a strong Python foundation (<span className="font-semibold text-gray-900">70%</span>) that gives you a real advantage. Your biggest gap is Machine Learning — you're at <span className="text-amber-500 font-semibold">20%</span> but need to reach <span className="text-emerald-600 font-semibold">90%</span> to achieve your AI Engineer goal. Your natural problem-solving strength will accelerate this journey. The recommended path prioritizes ML fundamentals first, then system design, then leadership skills.
                </p>
              </motion.div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/dashboard"
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-md"
                >
                  Go to Command Center
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/recommendations"
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-200 text-sm font-medium transition-all shadow-sm"
                >
                  View Recommendations
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
