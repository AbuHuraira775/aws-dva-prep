import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type BadgeTone = 'primary' | 'aws' | 'success' | 'danger' | 'warning' | 'info' | 'muted';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClass: Record<BadgeTone, string> = {
  primary: 'bg-primary-soft text-primary',
  aws: 'bg-[rgba(255,153,0,0.12)] text-[#9a5700]',
  success: 'bg-[rgba(34,197,94,0.12)] text-[#15803d]',
  danger: 'bg-[rgba(239,68,68,0.12)] text-[#b91c1c]',
  warning: 'bg-[rgba(245,158,11,0.12)] text-[#92400e]',
  info: 'bg-[rgba(59,130,246,0.12)] text-[#1d4ed8]',
  muted: 'bg-surface-hover text-text-muted',
};

export function Badge({ className, tone = 'primary', ...props }: BadgeProps) {
  return <span className={cn('badge', toneClass[tone], className)} {...props} />;
}
