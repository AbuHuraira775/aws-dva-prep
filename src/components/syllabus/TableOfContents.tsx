import { cn } from '@/lib/cn';

export interface TocItem {
  id: string;
  title: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  activeId?: string;
}

export function TableOfContents({ items, activeId }: TableOfContentsProps) {
  return (
    <nav aria-label="On this page" className="hidden xl:block">
      <div className="sticky top-24">
        <h2 className="mb-3 text-xs font-semibold tracking-wide text-text-subtle uppercase">
          On this page
        </h2>
        <ul className="space-y-1 border-l border-border">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  'block border-l-2 border-transparent py-1 pl-3 text-sm no-underline transition-colors',
                  activeId === item.id
                    ? 'border-primary text-primary'
                    : 'text-text-muted hover:text-text',
                )}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
