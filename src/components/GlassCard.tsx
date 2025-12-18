import { ReactNode } from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div
      className={`backdrop-blur-[32px] bg-white/[0.08] border border-white/20 rounded-3xl shadow-2xl shadow-black/20 ${
        hover ? 'transition-all duration-500 hover:bg-white/[0.12] hover:border-white/30 hover:shadow-3xl hover:shadow-blue-500/10 hover:-translate-y-1' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}