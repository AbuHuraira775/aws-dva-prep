import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        'inline-flex h-8 items-center gap-2 text-text no-underline hover:text-text focus-visible:rounded-md',
        className,
      )}
      aria-label="Cert Prep home"
    >
      <img
        src="/logo.png"
        alt=""
        width={28}
        height={28}
        className="h-8 w-8 shrink-0 object-contain dark:invert"
      />
      <span className="font-display text-lg font-bold leading-none tracking-tight">
        Cert <span className="text-primary">Prep</span>
      </span>
    </Link>
  );
}
