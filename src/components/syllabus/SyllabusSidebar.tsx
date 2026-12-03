import { NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { DOMAIN_LABELS, DOMAIN_ORDER } from '@/lib/domains';
import { getServicesByDomain } from '@/data/syllabus';
import { cn } from '@/lib/cn';
import { selectSidebarOpen, useUiStore } from '@/stores/uiStore';
import type { ExamDomain } from '@/types/exam';

export function SyllabusSidebar() {
  const sidebarOpen = useUiStore(selectSidebarOpen);
  const [openDomains, setOpenDomains] = useState<Record<ExamDomain, boolean>>({
    development: true,
    security: true,
    deployment: true,
    troubleshooting: true,
  });

  if (!sidebarOpen) return null;

  return (
    <aside className="w-full shrink-0 border-b border-border lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] lg:w-64 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:pr-4">
      <div className="mb-4">
        <NavLink
          to="/syllabus"
          end
          className={({ isActive }) =>
            cn(
              'block rounded-lg px-3 py-2 text-sm font-semibold no-underline',
              isActive ? 'bg-primary-soft text-primary' : 'text-text hover:bg-surface-hover',
            )
          }
        >
          Syllabus home
        </NavLink>
        <NavLink
          to="/syllabus/comparisons"
          className={({ isActive }) =>
            cn(
              'mt-1 block rounded-lg px-3 py-2 text-sm no-underline',
              isActive ? 'bg-primary-soft text-primary' : 'text-text-muted hover:bg-surface-hover',
            )
          }
        >
          Which service?
        </NavLink>
      </div>

      {DOMAIN_ORDER.map((domain) => {
        const services = getServicesByDomain(domain);
        const open = openDomains[domain];
        return (
          <div key={domain} className="mb-3">
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold tracking-wide text-text-subtle uppercase hover:bg-surface-hover"
              onClick={() => setOpenDomains((s) => ({ ...s, [domain]: !s[domain] }))}
              aria-expanded={open}
            >
              {DOMAIN_LABELS[domain]}
              <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
            </button>
            {open && (
              <ul className="mt-1 space-y-0.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <NavLink
                      to={`/syllabus/${service.slug}`}
                      className={({ isActive }) =>
                        cn(
                          'block rounded-lg px-3 py-1.5 text-sm no-underline',
                          isActive
                            ? 'bg-primary-soft font-medium text-primary'
                            : 'text-text-muted hover:bg-surface-hover hover:text-text',
                        )
                      }
                    >
                      {service.name}
                      {service.likelyDvaC03 && (
                        <span className="ml-1 text-[10px] text-aws">C03</span>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </aside>
  );
}
