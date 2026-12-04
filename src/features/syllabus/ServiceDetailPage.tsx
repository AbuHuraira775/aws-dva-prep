import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { Callout } from '@/components/ui/Callout';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TableOfContents } from '@/components/syllabus/TableOfContents';
import { getQuestionsByService } from '@/data/exams';
import { getServiceBySlug, getServicesByTrack } from '@/data/syllabus';
import { DOMAIN_LABELS, SYLLABUS_TRACK_META } from '@/lib/domains';
import { selectStudiedServices, useProgressStore } from '@/stores/progressStore';
import { useUiStore } from '@/stores/uiStore';

const TOC = [
  { id: 'what-is-it', title: 'What is it?' },
  { id: 'capabilities', title: 'What can it do?' },
  { id: 'when-to-use', title: 'Purpose / When to use' },
  { id: 'cannot-do', title: 'What it CANNOT do' },
  { id: 'exam-verdict', title: 'Exam Verdict' },
  { id: 'snippet', title: 'Code / CLI' },
  { id: 'related', title: 'Related & practice' },
  { id: 'docs', title: 'Official docs' },
] as const;

export function ServiceDetailPage() {
  const { serviceSlug = '' } = useParams();
  const service = getServiceBySlug(serviceSlug);
  const studied = useProgressStore(selectStudiedServices);
  const toggleStudied = useProgressStore((s) => s.toggleStudied);
  const setSyllabusTrack = useUiStore((s) => s.setSyllabusTrack);
  const [activeId, setActiveId] = useState<string>('what-is-it');

  const practice = useMemo(
    () => (service ? getQuestionsByService(service.slug).slice(0, 8) : []),
    [service],
  );

  const trackServices = service ? getServicesByTrack(service.track) : [];
  const index = trackServices.findIndex((s) => s.slug === serviceSlug);
  const prev = index > 0 ? trackServices[index - 1] : undefined;
  const next =
    index >= 0 && index < trackServices.length - 1 ? trackServices[index + 1] : undefined;

  useEffect(() => {
    if (service) setSyllabusTrack(service.track);
  }, [service, setSyllabusTrack]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    for (const item of TOC) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [serviceSlug]);

  if (!service) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Service not found</h1>
        <Link to="/syllabus" className="mt-4 inline-block">
          Back to syllabus
        </Link>
      </div>
    );
  }

  const isStudied = studied.includes(service.slug);

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_220px]">
      <article>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge tone="primary">{SYLLABUS_TRACK_META[service.track].label}</Badge>
          <Badge tone="muted">{DOMAIN_LABELS[service.domain]}</Badge>
          {service.likelyDvaC03 && <Badge tone="aws">Likely in DVA-C03</Badge>}
        </div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold sm:text-4xl">{service.name}</h1>
            <p className="mt-3 max-w-2xl text-text-muted">{service.shortDescription}</p>
          </div>
          <Button
            variant={isStudied ? 'secondary' : 'primary'}
            onClick={() => toggleStudied(service.slug)}
            aria-pressed={isStudied}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isStudied ? 'Studied' : 'Mark as studied'}
          </Button>
        </div>

        <section id="what-is-it" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">What is it?</h2>
          <p className="mt-3 leading-relaxed text-text-muted">{service.sections.whatIsIt}</p>
          <Callout tone="hint" title="Analogy">
            {service.sections.analogy}
          </Callout>
        </section>

        <section id="capabilities" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">What can it do?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-text-muted">
            {service.sections.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="when-to-use" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">Purpose / When to use it</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-text-muted">
            {service.sections.whenToUse.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Callout tone="info" title="Architecture example">
            {service.sections.architectureExample}
          </Callout>
        </section>

        <section id="cannot-do" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">What it CANNOT do</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-text-muted">
            {service.sections.cannotDo.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="exam-verdict" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">Exam Verdict</h2>
          <div className="mt-4 rounded-xl border border-primary/30 bg-primary-soft p-5">
            <p className="text-sm font-semibold text-primary">One-line verdict</p>
            <p className="mt-1 text-text">{service.sections.examVerdict.verdict}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-text">Choose when</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-text-muted">
                  {service.sections.examVerdict.chooseWhen.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text">Vs alternatives</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-text-muted">
                  {service.sections.examVerdict.vsAlternatives.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-sm font-semibold text-text">Remember for the exam</h3>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-text-muted">
                {service.sections.examVerdict.remember.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h3 className="text-sm font-semibold text-text">Common traps</h3>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-text-muted">
                {service.sections.examVerdict.traps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="snippet" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">Code / CLI snippet</h2>
          <div className="mt-4">
            <CodeBlock
              code={service.sections.snippet.code}
              language={service.sections.snippet.language}
              label={service.sections.snippet.label}
            />
          </div>
        </section>

        <section id="related" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">Related services & practice</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {service.sections.relatedServices.map((slug) => (
              <Link
                key={slug}
                to={`/syllabus/${slug}`}
                className="rounded-lg border border-border px-3 py-1.5 text-sm no-underline hover:border-primary"
              >
                {slug}
              </Link>
            ))}
          </div>
          <h3 className="mt-6 text-sm font-semibold text-text">
            Practice questions for this service
          </h3>
          {practice.length === 0 ? (
            <p className="mt-2 text-sm text-text-muted">
              No tagged questions yet for this slug. Broader exams still cover related scenarios.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {practice.map((q) => (
                <li key={q.id} className="text-sm">
                  <Link to={`/exams/${q.examId}/intro`}>
                    {q.examId} · Q{q.number}
                  </Link>
                  <span className="ml-2 text-text-muted">{q.stem.slice(0, 90)}…</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="docs" className="mt-10 scroll-mt-28">
          <h2 className="text-2xl font-semibold">Official docs</h2>
          <a
            href={service.officialDocsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm"
          >
            Open AWS documentation <ExternalLink className="h-4 w-4" />
          </a>
        </section>

        <nav className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          {prev ? (
            <Link to={`/syllabus/${prev.slug}`} className="text-sm no-underline">
              ← {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={`/syllabus/${next.slug}`} className="text-sm no-underline">
              {next.name} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>

      <TableOfContents items={[...TOC]} activeId={activeId} />
    </div>
  );
}
