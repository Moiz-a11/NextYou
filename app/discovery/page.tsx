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
  { ai: "Hey! I'm your NEXTYOU AI. I'm here to understand who you are today and help map out who you want to become. Let's start simple — tell me a bit about yourself.", placeholder: "I'm a student / developer / designer...", sidebarUpdate: null },
  { ai: "That's a great starting point. Now tell me — what are you currently good at? What skills do you use most?", placeholder: "Python, design, writing...", sidebarUpdate: { section: "currentSelf", item: "Identity captured" } },
  { ai: "Interesting. And what kind of person do you want to become? Paint me a picture of your future self — not just what you'll do, but who you'll be.", placeholder: "I want to become an AI engineer, leader...", sidebarUpdate: { section: "currentSelf", item: "Skills mapped" } },
  { ai: "Love that vision. What's the biggest gap you feel between where you are now and that future version of you?", placeholder: "Lack of ML knowledge, experience, confidence...", sidebarUpdate: { section: "futureSelf", item: "Future identity set" } },
  { ai: "What does a typical week look like for you right now? What habits or routines do you have?", placeholder: "I code daily, read occasionally...", sidebarUpdate: { section: "futureSelf", item: "Goals captured" } },
  { ai: "Perfect. I have everything I need to understand your growth gap and build your personalized path. One last thing — what's the one thing you wish you could change about yourself most?", placeholder: "Be more consistent, take more action...", sidebarUpdate: { section: "currentSelf", item: "Habits analyzed" } },
];

const sidebarItems = {
  currentSelf: ["Identity captured", "Skills mapped", "Habits analyzed", "Interests noted", "Challenges identified"],
  futureSelf: ["Future identity set", "Goals captured", "Desired skills outlined", "Timeline defined"],
};

export default function DiscoveryPage() {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, role: "ai", text: conversationFlow[0].ai }]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [completedCurrent, setCompletedCurrent] = useState<string[]>([]);
  const [completedFuture, setCompletedFuture] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { id: messages.length, role: "user", text: input.trim() };
    const currentFlow = conversationFlow[step];
    setMessages((prev) => [...prev, userMsg]);
    setUserAnswers((prev) => [...prev, input.trim()]);
    setInput("");

    if (currentFlow.sidebarUpdate) {
      const { section, item } = currentFlow.sidebarUpdate;
      if (section === "currentSelf") setCompletedCurrent((p) => [...p, item]);
      if (section === "futureSelf") setCompletedFuture((p) => [...p, item]);
    }

    const nextStep = step + 1;
    if (nextStep < conversationFlow.length) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [...prev, { id: prev.length, role: "ai", text: conversationFlow[nextStep].ai }]);
        setIsTyping(false);
        setStep(nextStep);
      }, 1200);
    } else {
      setIsTyping(true);
      setTimeout(async () => {
        setMessages((prev) => [...prev, { id: prev.length, role: "ai", text: "✨ Incredible. I now have a complete picture of your current self and your future self. I'm analyzing your growth gap and building your personalized path right now. Ready to see your AI analysis?" }]);
        setCompletedCurrent(sidebarItems.currentSelf);
        setCompletedFuture(sidebarItems.futureSelf);
        setIsTyping(false);
        setDone(true);

        // Submit onboarding to backend if user is logged in
        try {
          const { submitOnboarding, getToken } = await import("@/lib/api");
          if (getToken()) {
            await submitOnboarding({
              current_self: userAnswers.slice(0, 3),
              future_self: userAnswers.slice(3),
              learning_style: "self-paced",
              media_preference: "video",
              goals: userAnswers.slice(3, 6),
            });
          }
        } catch {
          // Silently continue even if onboarding API fails
        }
      }, 1400);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC] flex flex-col">
      {/* Top bar */}
      <div className="relative z-50 flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-sm tracking-widest text-gray-900">NEXTYOU</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          AI Self Discovery
        </div>
        <Link href="/" className="text-xs text-gray-400 hover:text-blue-600 transition-colors">← Back</Link>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Chat Panel */}
        <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-4 py-6">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pb-4 pr-2">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                    msg.role === "ai"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 border border-gray-200 text-gray-500"
                  }`}>
                    {msg.role === "ai" ? <Zap className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div className={`max-w-lg rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "ai"
                      ? "bg-white border border-gray-200 text-gray-800 shadow-sm"
                      : "bg-blue-600 text-white"
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 flex items-center gap-1.5 shadow-sm">
                  {[0, 1, 2].map((i) => (
                    <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500"
                      animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }} />
                  ))}
                </div>
              </motion.div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          {!done ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-3 flex items-center gap-3 shadow-sm">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={conversationFlow[step]?.placeholder || "Type your response..."}
                className="flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all"
                aria-label="Send"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row gap-3">
              <Link href="/analysis" className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all shadow-md text-sm">
                View AI Analysis
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/dashboard" className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-200 text-sm font-medium transition-all shadow-sm">
                Go to Dashboard
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}

          {/* Progress bar */}
          <div className="mt-3 flex items-center gap-2">
            {conversationFlow.map((_, i) => (
              <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= step ? "bg-blue-500" : "bg-gray-200"}`} />
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-1">
            Step {Math.min(step + 1, conversationFlow.length)} of {conversationFlow.length}
          </p>
        </div>

        {/* Side panel */}
        <div className="hidden lg:flex w-72 flex-col gap-4 p-6 border-l border-gray-200 bg-[#F8FAFC]">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Building Your Identity</h3>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <span className="text-sm font-semibold text-gray-900">Current Self</span>
            </div>
            <div className="space-y-2">
              {sidebarItems.currentSelf.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${completedCurrent.includes(item) ? "text-blue-600" : "text-gray-200"}`} />
                  <span className={`text-xs transition-colors ${completedCurrent.includes(item) ? "text-gray-700" : "text-gray-300"}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="text-sm font-semibold text-gray-900">Future Self</span>
            </div>
            <div className="space-y-2">
              {sidebarItems.futureSelf.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 transition-colors ${completedFuture.includes(item) ? "text-emerald-600" : "text-gray-200"}`} />
                  <span className={`text-xs transition-colors ${completedFuture.includes(item) ? "text-gray-700" : "text-gray-300"}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {done && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
              <div className="text-2xl mb-2">✨</div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Discovery Complete</p>
              <p className="text-xs text-gray-400">Your identity model is ready</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
