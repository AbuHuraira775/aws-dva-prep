import type { ReactNode } from 'react';
import { AlertTriangle, Info, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/cn';

type CalloutTone = 'info' | 'warning' | 'hint';

interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

const styles: Record<
  CalloutTone,
  { border: string; bg: string; icon: typeof Info; label: string }
> = {
  info: {
    border: 'border-l-info',
    bg: 'bg-info/10',
    icon: Info,
    label: 'Info',
  },
  warning: {
    border: 'border-l-warning',
    bg: 'bg-warning/10',
    icon: AlertTriangle,
    label: 'Warning',
  },
  hint: {
    border: 'border-l-primary',
    bg: 'bg-primary-soft',
    icon: Lightbulb,
    label: 'Hint',
  },
};

export function Callout({ tone = 'info', title, children, className }: CalloutProps) {
  const config = styles[tone];
  const Icon = config.icon;

  return (
    <aside
      className={cn(
        'my-6 rounded-xl border border-border border-l-4 px-4 py-3',
        config.border,
        config.bg,
        className,
      )}
    >
      <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-text">
        <Icon className="h-4 w-4" aria-hidden />
        {title ?? config.label}
      </div>
      <div className="text-sm leading-relaxed text-text-muted">{children}</div>
    </aside>
  );
}
