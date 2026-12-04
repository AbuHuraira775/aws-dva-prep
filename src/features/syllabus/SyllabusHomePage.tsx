import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Callout } from '@/components/ui/Callout';
import { TrackSwitcher } from '@/components/syllabus/TrackSwitcher';
import {
  DOMAIN_LABELS,
  DOMAIN_WEIGHTS,
  getDomainOrderForTrack,
  SYLLABUS_TRACK_META,
} from '@/lib/domains';
import { getServicesByDomain, getServicesByTrack } from '@/data/syllabus';
import { selectStudiedServices, useProgressStore } from '@/stores/progressStore';
import { selectSyllabusTrack, useUiStore } from '@/stores/uiStore';

export function SyllabusHomePage() {
  const studied = useProgressStore(selectStudiedServices);
  const track = useUiStore(selectSyllabusTrack);
  const trackServices = getServicesByTrack(track);
  const domains = getDomainOrderForTrack(track);
  const meta = SYLLABUS_TRACK_META[track];
  const studiedInTrack = trackServices.filter((service) => studied.includes(service.slug)).length;
  const progress = Math.round((studiedInTrack / Math.max(trackServices.length, 1)) * 100);

  return (
    <div>
      <Badge tone="primary" className="mb-3">
        Docs-style syllabus
      </Badge>
      <h1 className="text-3xl font-bold sm:text-4xl">{meta.label} syllabus</h1>
      <p className="mt-3 max-w-2xl text-text-muted">
        {meta.blurb} Study by domain with capabilities, limitations, exam verdicts, and practice
        links. Mark topics as studied to track progress.
      </p>

      <div className="mt-6">
        <TrackSwitcher />
      </div>

      <div className="mt-6 card p-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-text">{meta.label} progress</span>
          <span className="text-text-muted">
            {studiedInTrack}/{trackServices.length} · {progress}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Callout tone="hint" title="How to use this section">
        Switch tracks above for DVA, AIF-C01, or CB130py. Open a topic, read the Exam Verdict card
        first if you are short on time, then drill into limitations and practice questions.
      </Callout>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {domains.map((domain) => {
          const services = getServicesByDomain(domain, track);
          const studiedCount = services.filter((s) => studied.includes(s.slug)).length;
          return (
            <section key={domain} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{DOMAIN_LABELS[domain]}</h2>
                  <p className="mt-1 text-sm text-text-muted">
                    Exam weight ~{Math.round(DOMAIN_WEIGHTS[domain] * 100)}%
                  </p>
                </div>
                <Badge tone="muted">
                  {studiedCount}/{services.length}
                </Badge>
              </div>
              <ul className="mt-4 space-y-1.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/syllabus/${service.slug}`}
                      className="text-sm no-underline hover:underline"
                    >
                      {service.name}
                      {service.likelyDvaC03 ? ' · Likely DVA-C03' : ''}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="mt-8">
        <Link to="/syllabus/comparisons" className="text-sm font-semibold">
          Open “Which service?” comparison cheat sheets →
        </Link>
      </div>
    </div>
  );
}
