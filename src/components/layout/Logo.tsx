import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        'inline-flex items-center gap-2 text-text no-underline hover:text-text focus-visible:rounded-md',
        className,
      )}
      aria-label="DVA Prep home"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/40 bg-primary-soft font-display text-sm font-bold text-primary">
        D
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight">
          DVA <span className="text-primary">Prep</span>
        </span>
      )}
    </Link>
  );
}
