import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export default function GlassCard({ children, className = "", hover = false, gradient = false }: GlassCardProps) {
  return (
    <div
      className={`
        relative rounded-2xl glass gradient-border
        ${hover ? "hover:bg-white/6 transition-all duration-300 cursor-pointer hover:glow-violet-sm" : ""}
        ${gradient ? "bg-gradient-to-br from-violet-900/10 to-transparent" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
