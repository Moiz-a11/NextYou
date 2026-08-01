"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Brain, Sparkles, Target, ChevronRight, Star, TrendingUp, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" as const } }),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/6 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/4 rounded-full blur-[150px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
            <Zap className="w-4 h-4 text-violet-400" />
          </div>
          <span className="font-bold text-sm tracking-widest gradient-text">NEXTYOU</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {["Features", "How it Works", "Agents"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm text-white/50 hover:text-white/80 transition-colors">
              {item}
            </a>
          ))}
        </div>
        <Link
          href="/discovery"
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all hover:shadow-lg hover:shadow-violet-500/20"
        >
          Start Free
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div custom={0} variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/25 text-xs text-violet-300 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            AI-Powered Personal Growth
          </motion.div>

          {/* Headline */}
          <motion.h1 custom={1} variants={fadeUp} className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            <span className="text-white">Become who</span>
            <br />
            <span className="gradient-text">you imagine.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p custom={2} variants={fadeUp} className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            NEXTYOU uses AI to understand who you are, who you want to become,
            and creates your personal growth path — step by step.
          </motion.p>

          {/* CTAs */}
          <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/discovery"
              className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-base transition-all hover:shadow-xl hover:shadow-violet-500/25"
            >
              Start Your Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl glass border border-white/10 text-white/70 hover:text-white text-base font-medium transition-all hover:bg-white/5"
            >
              View Demo
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div custom={4} variants={fadeUp} className="flex items-center justify-center gap-8 text-sm text-white/30">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-1">
                {["V","A","M","J"].map((l, i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-xs font-bold text-white border border-background">{l}</div>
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

        {/* Hero visual — identity flow diagram */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="glass gradient-border rounded-3xl p-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-4 flex-wrap">
              {[
                { label: "ME", sub: "Current Self", color: "from-violet-600 to-purple-600", icon: "👤" },
                { label: "→", color: "", icon: "" },
                { label: "AI", sub: "Understanding", color: "from-blue-600 to-cyan-600", icon: "🧠" },
                { label: "→", color: "", icon: "" },
                { label: "I AM", sub: "Future Self", color: "from-emerald-600 to-teal-600", icon: "⭐" },
                { label: "→", color: "", icon: "" },
                { label: "PATH", sub: "Growth Journey", color: "from-amber-600 to-orange-600", icon: "🚀" },
              ].map((item, i) =>
                item.label === "→" ? (
                  <div key={i} className="text-white/20 text-xl font-light hidden sm:block">→</div>
                ) : (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.15 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {item.icon}
                    </div>
                    <span className="text-sm font-bold text-white">{item.label}</span>
                    <span className="text-xs text-white/40">{item.sub}</span>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">How it works</p>
          <h2 className="text-4xl font-bold text-white">Three steps to your future self</h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">AI analyzes who you are today, maps the gap to who you want to be, then builds your exact path forward.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Understand Yourself",
              desc: "Have a natural conversation with our AI. Tell it about your skills, interests, habits, and challenges. No boring forms.",
              icon: Brain,
              color: "violet",
            },
            {
              step: "02",
              title: "Discover Your Future Identity",
              desc: "Define who you want to become. Your AI helps articulate your future self clearly — as an identity, not just goals.",
              icon: Target,
              color: "blue",
            },
            {
              step: "03",
              title: "Follow Your Growth Path",
              desc: "Get a personalized roadmap with curated content, experts, projects, and events — all matched to close your specific gaps.",
              icon: TrendingUp,
              color: "emerald",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            const colors: Record<string, string> = {
              violet: "from-violet-600/20 to-violet-600/5 border-violet-500/20",
              blue: "from-blue-600/20 to-blue-600/5 border-blue-500/20",
              emerald: "from-emerald-600/20 to-emerald-600/5 border-emerald-500/20",
            };
            const iconColors: Record<string, string> = {
              violet: "text-violet-400 bg-violet-500/20",
              blue: "text-blue-400 bg-blue-500/20",
              emerald: "text-emerald-400 bg-emerald-500/20",
            };
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative rounded-2xl p-6 bg-gradient-to-br border ${colors[item.color]}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconColors[item.color]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl font-black text-white/5">{item.step}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* AI Agents section */}
      <section id="agents" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">AI Agents</p>
          <h2 className="text-4xl font-bold text-white">Your personal growth team</h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">Three specialized AI agents working in harmony to accelerate your transformation.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Identity Agent",
              role: "Self Discovery",
              desc: "Builds a deep model of who you are — skills, personality, patterns, strengths, and blind spots — through natural conversation.",
              icon: "🪞",
              tags: ["Self Analysis", "Pattern Recognition", "Personality Mapping"],
            },
            {
              name: "Growth Planner",
              role: "Strategic Roadmap",
              desc: "Analyzes the gap between your current and future self, then builds a prioritized, time-bound roadmap with actionable milestones.",
              icon: "🗺️",
              tags: ["Gap Analysis", "Milestone Planning", "Progress Tracking"],
            },
            {
              name: "Curator Agent",
              role: "Personalized Content",
              desc: "Continuously searches and curates the best resources — courses, books, experts, projects, events — matched exactly to your gaps.",
              icon: "🎯",
              tags: ["Content Curation", "Expert Matching", "Relevance Scoring"],
            },
          ].map((agent, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass gradient-border rounded-2xl p-6 hover:bg-white/5 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-2xl mb-4 group-hover:bg-violet-500/15 transition-colors">
                {agent.icon}
              </div>
              <div className="mb-1">
                <span className="text-xs text-violet-400 font-medium tracking-wide">{agent.role}</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{agent.name}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{agent.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {agent.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-white/40">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-3">Features</p>
          <h2 className="text-4xl font-bold text-white">An AI growth operating system</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: "💬", title: "AI Conversation", desc: "Natural dialogue-based onboarding, no forms" },
            { icon: "📊", title: "Skill Mapping", desc: "Visual gap analysis between now and your goals" },
            { icon: "🎯", title: "Smart Recommendations", desc: "Every resource explained with why it helps you" },
            { icon: "📈", title: "Growth Timeline", desc: "Track your evolution from past to future" },
            { icon: "🧬", title: "Identity Engine", desc: "Deep AI model of your current and future self" },
            { icon: "🚀", title: "Today's Focus", desc: "One clear task every day to move forward" },
            { icon: "👥", title: "Expert Matching", desc: "Connect with mentors who've walked your path" },
            { icon: "⚡", title: "Real-time Updates", desc: "Path adapts as you grow and goals evolve" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass gradient-border rounded-xl p-5 hover:bg-white/5 transition-all"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h4 className="text-sm font-semibold text-white mb-1">{f.title}</h4>
              <p className="text-xs text-white/40 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 to-indigo-900/40" />
          <div className="absolute inset-0 glass" />
          <div className="relative p-12 md:p-20 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Your future self is waiting.
            </h2>
            <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
              Start your AI-powered growth journey today. Understand exactly who you need to become and how to get there.
            </p>
            <Link
              href="/discovery"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-lg transition-all hover:shadow-xl hover:shadow-violet-500/30"
            >
              Begin Self Discovery
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="mt-4 text-white/30 text-sm">Free to start. No credit card required.</p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 px-6 py-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
              <Zap className="w-3 h-3 text-violet-400" />
            </div>
            <span className="text-sm font-bold gradient-text tracking-widest">NEXTYOU</span>
          </div>
          <p className="text-xs text-white/20">© 2026 NEXTYOU. AI-powered growth companion.</p>
          <div className="flex gap-4 text-xs text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
