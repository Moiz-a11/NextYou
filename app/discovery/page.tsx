"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Send, ArrowRight, User, Zap, CheckCircle2, ChevronRight } from "lucide-react";

interface Message {
  id: number;
  role: "ai" | "user";
  text: string;
  typing?: boolean;
}

const conversationFlow = [
  {
    ai: "Hey! I'm your NEXTYOU AI. I'm here to understand who you are today and help map out who you want to become. Let's start simple — tell me a bit about yourself.",
    placeholder: "I'm a student / developer / designer...",
    sidebarUpdate: null,
  },
  {
    ai: "That's a great starting point. Now tell me — what are you currently good at? What skills do you use most?",
    placeholder: "Python, design, writing...",
    sidebarUpdate: { section: "currentSelf", item: "Identity captured" },
  },
  {
    ai: "Interesting. And what kind of person do you want to become? Paint me a picture of your future self — not just what you'll do, but who you'll be.",
    placeholder: "I want to become an AI engineer, leader...",
    sidebarUpdate: { section: "currentSelf", item: "Skills mapped" },
  },
  {
    ai: "Love that vision. What's the biggest gap you feel between where you are now and that future version of you?",
    placeholder: "Lack of ML knowledge, experience, confidence...",
    sidebarUpdate: { section: "futureSelf", item: "Future identity set" },
  },
  {
    ai: "What does a typical week look like for you right now? What habits or routines do you have?",
    placeholder: "I code daily, read occasionally...",
    sidebarUpdate: { section: "futureSelf", item: "Goals captured" },
  },
  {
    ai: "Perfect. I have everything I need to understand your growth gap and build your personalized path. One last thing — what's the one thing you wish you could change about yourself most?",
    placeholder: "Be more consistent, take more action...",
    sidebarUpdate: { section: "currentSelf", item: "Habits analyzed" },
  },
];

const sidebarItems = {
  currentSelf: [
    "Identity captured",
    "Skills mapped",
    "Habits analyzed",
    "Interests noted",
    "Challenges identified",
  ],
  futureSelf: [
    "Future identity set",
    "Goals captured",
    "Desired skills outlined",
    "Timeline defined",
  ],
};

export default function DiscoveryPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "ai", text: conversationFlow[0].ai },
  ]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [completedCurrent, setCompletedCurrent] = useState<string[]>([]);
  const [completedFuture, setCompletedFuture] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { id: messages.length, role: "user", text: input.trim() };
    const currentFlow = conversationFlow[step];
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Update sidebar
    if (currentFlow.sidebarUpdate) {
      const { section, item } = currentFlow.sidebarUpdate;
      if (section === "currentSelf") setCompletedCurrent((p) => [...p, item]);
      if (section === "futureSelf") setCompletedFuture((p) => [...p, item]);
    }

    const nextStep = step + 1;
    if (nextStep < conversationFlow.length) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: prev.length, role: "ai", text: conversationFlow[nextStep].ai },
        ]);
        setIsTyping(false);
        setStep(nextStep);
      }, 1200);
    } else {
      // Final step
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length,
            role: "ai",
            text: "✨ Incredible. I now have a complete picture of your current self and your future self. I'm analyzing your growth gap and building your personalized path right now. Ready to see your AI analysis?",
          },
        ]);
        setCompletedCurrent(sidebarItems.currentSelf);
        setCompletedFuture(sidebarItems.futureSelf);
        setIsTyping(false);
        setDone(true);
      }, 1400);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/6 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
      </div>

      {/* Top bar */}
      <div className="relative z-50 flex items-center justify-between px-6 py-4 glass border-b border-white/6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-violet-400" />
          </div>
          <span className="font-bold text-sm tracking-widest gradient-text">NEXTYOU</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-white/40">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          AI Self Discovery
        </div>
        <Link href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors">← Back</Link>
      </div>

      <div className="flex flex-1 relative z-10 overflow-hidden">
        {/* Chat Panel */}
        <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-4 py-6">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pb-4 pr-2">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                      msg.role === "ai"
                        ? "bg-violet-600/20 border border-violet-500/30 text-violet-400"
                        : "bg-white/8 border border-white/12 text-white/60"
                    }`}
                  >
                    {msg.role === "ai" ? <Zap className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`max-w-lg rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "ai"
                        ? "glass border border-white/8 text-white/85"
                        : "bg-violet-600/20 border border-violet-500/30 text-white/90"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-violet-400" />
                </div>
                <div className="glass border border-white/8 rounded-2xl px-4 py-3 flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-violet-400"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          {!done ? (
            <div className="glass border border-white/8 rounded-2xl p-3 flex items-center gap-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={conversationFlow[step]?.placeholder || "Type your response..."}
                className="flex-1 bg-transparent text-sm text-white/85 placeholder:text-white/25 outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all"
                aria-label="Send"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link
                href="/analysis"
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-violet-500/20 text-sm"
              >
                View AI Analysis
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl glass border border-white/10 text-white/60 hover:text-white text-sm font-medium transition-all"
              >
                Go to Dashboard
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}

          {/* Progress bar */}
          <div className="mt-3 flex items-center gap-2">
            {conversationFlow.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  i <= step ? "bg-violet-500" : "bg-white/8"
                }`}
              />
            ))}
          </div>
          <p className="text-center text-xs text-white/25 mt-1">
            Step {Math.min(step + 1, conversationFlow.length)} of {conversationFlow.length}
          </p>
        </div>

        {/* Side panel */}
        <div className="hidden lg:flex w-72 flex-col gap-4 p-6 border-l border-white/6">
          <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest">Building Your Identity</h3>

          {/* Current Self */}
          <div className="glass border border-white/8 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-violet-500/20 flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-violet-400" />
              </div>
              <span className="text-sm font-semibold text-white">Current Self</span>
            </div>
            <div className="space-y-2">
              {sidebarItems.currentSelf.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
                      completedCurrent.includes(item) ? "text-violet-400" : "text-white/15"
                    }`}
                  />
                  <span className={`text-xs transition-colors ${completedCurrent.includes(item) ? "text-white/70" : "text-white/25"}`}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Future Self */}
          <div className="glass border border-white/8 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <span className="text-sm font-semibold text-white">Future Self</span>
            </div>
            <div className="space-y-2">
              {sidebarItems.futureSelf.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${
                      completedFuture.includes(item) ? "text-emerald-400" : "text-white/15"
                    }`}
                  />
                  <span className={`text-xs transition-colors ${completedFuture.includes(item) ? "text-white/70" : "text-white/25"}`}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Completion */}
          {done && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass border border-emerald-500/25 rounded-2xl p-4 text-center"
            >
              <div className="text-2xl mb-2">✨</div>
              <p className="text-sm font-semibold text-white mb-1">Discovery Complete</p>
              <p className="text-xs text-white/40">Your identity model is ready</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
