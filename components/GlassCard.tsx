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
        relative rounded-2xl bg-white border border-gray-200 shadow-sm
        ${hover ? "hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer" : ""}
        ${gradient ? "bg-gradient-to-br from-blue-50/50 to-transparent" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
