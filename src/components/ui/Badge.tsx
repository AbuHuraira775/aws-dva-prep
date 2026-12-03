import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type BadgeTone = 'primary' | 'aws' | 'success' | 'danger' | 'warning' | 'info' | 'muted';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClass: Record<BadgeTone, string> = {
  primary: 'bg-primary-soft text-primary',
  aws: 'bg-[rgba(255,153,0,0.15)] text-aws',
  success: 'bg-[rgba(34,197,94,0.15)] text-success',
  danger: 'bg-[rgba(239,68,68,0.15)] text-danger',
  warning: 'bg-[rgba(245,158,11,0.15)] text-warning',
  info: 'bg-[rgba(59,130,246,0.15)] text-info',
  muted: 'bg-surface-hover text-text-muted',
};

export function Badge({ className, tone = 'primary', ...props }: BadgeProps) {
  return <span className={cn('badge', toneClass[tone], className)} {...props} />;
}
