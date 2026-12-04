import { cn } from '@/lib/cn';
import { SYLLABUS_TRACK_META } from '@/lib/domains';
import { selectSyllabusTrack, useUiStore } from '@/stores/uiStore';
import type { SyllabusTrack } from '@/types/syllabus';

const TRACKS: SyllabusTrack[] = ['dva', 'aif', 'couchbase'];

interface TrackSwitcherProps {
  className?: string;
  compact?: boolean;
}

export function TrackSwitcher({ className, compact = false }: TrackSwitcherProps) {
  const track = useUiStore(selectSyllabusTrack);
  const setSyllabusTrack = useUiStore((s) => s.setSyllabusTrack);

  return (
    <div className={cn('flex flex-wrap gap-2', className)} role="tablist" aria-label="Syllabus track">
      {TRACKS.map((item) => {
        const meta = SYLLABUS_TRACK_META[item];
        const active = track === item;
        return (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setSyllabusTrack(item)}
            className={cn(
              'rounded-xl border px-3 py-2 text-left transition-colors',
              active
                ? 'border-primary bg-primary-soft text-primary'
                : 'border-border text-text-muted hover:border-border-strong hover:text-text',
              compact ? 'min-w-0' : 'min-w-[9.5rem]',
            )}
          >
            <div className="text-xs font-semibold uppercase tracking-wide">{meta.provider}</div>
            <div className="text-sm font-semibold">{meta.label}</div>
            {!compact && <div className="mt-1 text-xs opacity-80">{meta.blurb}</div>}
          </button>
        );
      })}
    </div>
  );
}
