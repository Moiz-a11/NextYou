"use client";
import { motion } from "framer-motion";

interface SkillBarProps {
  skill: string;
  current: number;
  target?: number;
  delay?: number;
  showTarget?: boolean;
  color?: "violet" | "blue" | "emerald" | "amber";
}

const colorMap = {
  violet: "from-blue-600 to-blue-400",
  blue: "from-blue-500 to-blue-400",
  emerald: "from-emerald-600 to-emerald-400",
  amber: "from-amber-500 to-amber-400",
};

export default function SkillBar({
  skill,
  current,
  target,
  delay = 0,
  showTarget = false,
  color = "blue",
}: SkillBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600 font-medium">{skill}</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900">{current}%</span>
          {showTarget && target && (
            <>
              <span className="text-gray-300 text-xs">→</span>
              <span className="text-xs text-blue-600 font-medium">{target}%</span>
            </>
          )}
        </div>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden relative">
        {/* Target bar (ghost) */}
        {showTarget && target && (
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-blue-100"
            style={{ width: `${target}%` }}
          />
        )}
        {/* Current bar */}
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]}`}
          initial={{ width: 0 }}
          animate={{ width: `${current}%` }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
