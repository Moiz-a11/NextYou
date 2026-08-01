"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Brain, Target, ChevronRight, Star, TrendingUp } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.45, ease: "easeOut" as const },
  }),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFC] overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]"
           style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm tracking-[0.12em] text-[#111827]">NEXTYOU</span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            {["Features", "How it Works", "Agents"].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}
                 className="text-sm text-[#64748B] hover:text-[#111827] transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login"
                  className="px-4 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#374151] font-medium hover:border-[#BFDBFE] hover:text-[#2563EB] transition-colors"
                  style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
              Sign In
            </Link>
            <Link href="/signup"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
                  style={{ boxShadow: "0 1px 2px rgba(37,99,235,0.3)" }}>
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-28 text-center">
        <motion.div initial="hidden" animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.09 } } }}
                    className="space-y-7">

          {/* Badge */}
          <motion.div custom={0} variants={fadeUp}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#2563EB] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
            AI-Powered Personal Growth
          </motion.div>

          {/* Headline */}
          <motion.h1 custom={1} variants={fadeUp}
                     className="text-5xl md:text-[68px] font-extrabold tracking-tight leading-[1.1] text-[#111827]">
            Become who<br />
            <span className="gradient-text">you imagine.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p custom={2} variants={fadeUp}
                    className="text-lg text-[#64748B] max-w-xl mx-auto leading-relaxed">
            NEXTYOU uses AI to understand who you are, who you want to become,
            and creates your personal growth path — step by step.
          </motion.p>

          {/* CTAs */}
          <motion.div custom={3} variants={fadeUp}
                      className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/discovery"
                  className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-all"
                  style={{ boxShadow: "0 2px 8px rgba(37,99,235,0.3)" }}>
              Start Your Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link href="/dashboard"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-[#E5E7EB] text-[#374151] hover:border-[#BFDBFE] hover:text-[#2563EB] text-sm font-medium transition-all"
                  style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
              View Demo <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div custom={4} variants={fadeUp}
                      className="flex items-center justify-center gap-8 text-sm text-[#94A3B8]">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {["V","A","M","J"].map((l, i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-[#2563EB] flex items-center justify-center text-[10px] font-bold text-white border-2 border-white">{l}</div>
                ))}
              </div>
              <span>2,400+ on waitlist</span>
            </div>
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              <span className="ml-1">4.9/5</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero visual */}
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }} className="mt-20">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-8 max-w-2xl mx-auto"
               style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              {[
                { label: "ME",   sub: "Current Self",   bg: "bg-[#2563EB]", icon: "👤" },
                { label: "→",    sub: "",               bg: "",             icon: "" },
                { label: "AI",   sub: "Understanding",  bg: "bg-[#6366F1]", icon: "🧠" },
                { label: "→",    sub: "",               bg: "",             icon: "" },
                { label: "I AM", sub: "Future Self",    bg: "bg-[#059669]", icon: "⭐" },
                { label: "→",    sub: "",               bg: "",             icon: "" },
                { label: "PATH", sub: "Growth Journey", bg: "bg-[#D97706]", icon: "🚀" },
              ].map((item, i) =>
                item.label === "→" ? (
                  <div key={i} className="text-[#D1D5DB] text-lg font-light hidden sm:block">→</div>
                ) : (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.88 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.65 + i * 0.09 }}
                              className="flex flex-col items-center gap-1.5">
                    <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center text-xl`}
                         style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
                      {item.icon}
                    </div>
                    <span className="text-sm font-bold text-[#111827]">{item.label}</span>
                    <span className="text-xs text-[#94A3B8]">{item.sub}</span>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="bg-[#F8FAFC] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-semibold tracking-[0.14em] uppercase mb-3">How it works</p>
            <h2 className="text-3xl font-bold text-[#111827]">Three steps to your future self</h2>
            <p className="mt-3 text-[#64748B] max-w-md mx-auto text-sm leading-relaxed">
              AI analyzes who you are today, maps the gap to who you want to be, then builds your exact path forward.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { step: "01", title: "Understand Yourself",          icon: Brain,      color: "text-[#2563EB] bg-[#EFF6FF]", desc: "Have a natural conversation with our AI. Tell it about your skills, interests, habits, and challenges. No boring forms." },
              { step: "02", title: "Discover Your Future Identity", icon: Target,     color: "text-[#6366F1] bg-[#EEF2FF]", desc: "Define who you want to become. Your AI helps articulate your future self clearly — as an identity, not just goals." },
              { step: "03", title: "Follow Your Growth Path",       icon: TrendingUp, color: "text-[#059669] bg-[#ECFDF5]", desc: "Get a personalized roadmap with curated content, experts, projects, and events — all matched to close your specific gaps." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                            className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:border-[#BFDBFE] transition-colors"
                            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-3xl font-black text-[#F3F4F6]">{item.step}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#111827] mb-2">{item.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── AI Agents ── */}
      <section id="agents">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-semibold tracking-[0.14em] uppercase mb-3">AI Agents</p>
            <h2 className="text-3xl font-bold text-[#111827]">Your personal growth team</h2>
            <p className="mt-3 text-[#64748B] max-w-md mx-auto text-sm leading-relaxed">
              Three specialized AI agents working in harmony to accelerate your transformation.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { name: "Identity Agent",  role: "Self Discovery",     icon: "🪞", desc: "Builds a deep model of who you are — skills, personality, patterns, strengths, and blind spots — through natural conversation.", tags: ["Self Analysis","Pattern Recognition","Personality Mapping"] },
              { name: "Growth Planner",  role: "Strategic Roadmap",  icon: "🗺️", desc: "Analyzes the gap between your current and future self, then builds a prioritized, time-bound roadmap with actionable milestones.", tags: ["Gap Analysis","Milestone Planning","Progress Tracking"] },
              { name: "Curator Agent",   role: "Personalized Content",icon: "🎯", desc: "Continuously searches and curates the best resources — courses, books, experts, projects, events — matched exactly to your gaps.", tags: ["Content Curation","Expert Matching","Relevance Scoring"] },
            ].map((agent, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                          className="bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:border-[#BFDBFE] transition-colors group"
                          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-2xl mb-4 group-hover:bg-[#DBEAFE] transition-colors">
                  {agent.icon}
                </div>
                <p className="text-xs text-[#2563EB] font-medium mb-1">{agent.role}</p>
                <h3 className="text-base font-semibold text-[#111827] mb-2">{agent.name}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed mb-4">{agent.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {agent.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E5E7EB] text-[#64748B]">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="bg-[#F8FAFC] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-semibold tracking-[0.14em] uppercase mb-3">Features</p>
            <h2 className="text-3xl font-bold text-[#111827]">An AI growth operating system</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "💬", title: "AI Conversation",     desc: "Natural dialogue-based onboarding, no forms" },
              { icon: "📊", title: "Skill Mapping",        desc: "Visual gap analysis between now and your goals" },
              { icon: "🎯", title: "Smart Recommendations",desc: "Every resource explained with why it helps you" },
              { icon: "📈", title: "Growth Timeline",      desc: "Track your evolution from past to future" },
              { icon: "🧬", title: "Identity Engine",      desc: "Deep AI model of your current and future self" },
              { icon: "🚀", title: "Today's Focus",        desc: "One clear task every day to move forward" },
              { icon: "👥", title: "Expert Matching",      desc: "Connect with mentors who've walked your path" },
              { icon: "⚡", title: "Real-time Updates",    desc: "Path adapts as you grow and goals evolve" },
            ].map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.97 }}
                          whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="bg-white border border-[#E5E7EB] rounded-xl p-5 hover:border-[#BFDBFE] transition-colors"
                          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
                <div className="text-2xl mb-3">{f.icon}</div>
                <h4 className="text-sm font-semibold text-[#111827] mb-1">{f.title}</h4>
                <p className="text-xs text-[#64748B] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#2563EB] rounded-2xl p-12 md:p-20 text-center"
                    style={{ boxShadow: "0 8px 32px rgba(37,99,235,0.2)" }}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Your future self is waiting.
          </h2>
          <p className="text-blue-100 mb-8 max-w-md mx-auto text-sm leading-relaxed">
            Start your AI-powered growth journey today. Understand exactly who you need to become and how to get there.
          </p>
          <Link href="/discovery"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#2563EB] font-semibold text-sm hover:bg-[#EFF6FF] transition-colors"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            Begin Self Discovery <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="mt-4 text-blue-200 text-xs">Free to start. No credit card required.</p>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#2563EB] flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold text-[#111827] tracking-[0.1em]">NEXTYOU</span>
          </div>
          <p className="text-xs text-[#94A3B8]">© 2026 NEXTYOU. AI-powered growth companion.</p>
          <div className="flex gap-5 text-xs text-[#94A3B8]">
            <a href="#" className="hover:text-[#2563EB] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#2563EB] transition-colors">Terms</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
