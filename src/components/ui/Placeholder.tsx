'use client';

import { cn } from '@/lib/cn';
import { Play, Image as ImageIcon, BarChart3, Video } from 'lucide-react';

interface PlaceholderProps {
  type: 'video' | 'image' | 'clip' | 'chart';
  label: string;
  aspectRatio?: string;
  className?: string;
}

const iconMap = {
  video: Play,
  image: ImageIcon,
  clip: Video,
  chart: BarChart3,
};

export function Placeholder({ type, label, aspectRatio = '16/9', className }: PlaceholderProps) {
  const Icon = iconMap[type];

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-bento)]',
        'bg-gradient-to-br from-charcoal-light via-charcoal to-charcoal-deep',
        'border border-white/[0.06]',
        className
      )}
      style={{ aspectRatio }}
    >
      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: 'url(/textures/noise.svg)',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Top-left highlight gradient */}
      <div className="absolute top-0 left-0 w-[60%] h-[60%] bg-gradient-radial from-cyan-fresh/[0.06] to-transparent pointer-events-none" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
          <Icon size={20} className="text-white/25" />
        </div>
        <span className="text-caption text-white/25 text-center px-4">
          {label}
        </span>
      </div>

      {/* Subtle animated ring for video */}
      {type === 'video' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full border border-cyan-fresh/10 animate-ping" style={{ animationDuration: '3s' }} />
        </div>
      )}
    </div>
  );
}
