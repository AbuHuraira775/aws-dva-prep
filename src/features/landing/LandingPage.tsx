import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Brain,
  ClipboardCheck,
  Gauge,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const stats = [
  { label: 'Course tracks', value: '6' },
  { label: 'Practice exams', value: '18' },
  { label: 'Questions', value: '1,020' },
  { label: 'AWS services', value: '40+' },
] as const;

const features = [
  {
    icon: ClipboardCheck,
    title: 'AWS-style exam flow',
    description:
      'Overview, checklist, candidate agreement, tutorial, and timed sessions that behave like a real proctored exam experience.',
  },
  {
    icon: BookOpen,
    title: 'Docs-style syllabus',
    description:
      'NestJS-inspired layout with domain sidebar, on-this-page TOC, exam verdicts, code snippets, and mark-as-studied progress.',
  },
  {
    icon: Gauge,
    title: 'Score reports that teach',
    description:
      'Scaled scores, domain bars, option-level explanations, and links back into the syllabus so every miss becomes a study cue.',
  },
  {
    icon: Brain,
    title: 'Dumps + predicted papers',
    description:
      'Each course track includes 3 past-pattern dump exams and 3 unofficial predicted/guess exams.',
  },
  {
    icon: Search,
    title: 'Ctrl+K search',
    description:
      'Fuzzy search across services and practice questions so you can jump from a weak topic straight into focused review.',
  },
  {
    icon: ShieldCheck,
    title: 'Local-first & private',
    description:
      'No backend and no accounts. Progress, bookmarks, and attempts persist in your browser with Zustand.',
  },
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-page relative py-20 sm:py-28 lg:py-32">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial="initial"
            animate="animate"
            transition={{ staggerChildren: 0.08 }}
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.35 }}>
              <Badge tone="primary" className="mb-6 px-3 py-1 text-xs uppercase tracking-wider">
                Multi-cert practice
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="font-display text-4xl font-bold leading-tight text-text sm:text-5xl lg:text-6xl"
            >
              <span className="block text-primary">Cert Prep</span>
              <span className="mt-3 block text-[0.72em] font-semibold text-text">
                Practice for DVA, AI Practitioner, and Couchbase
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg"
            >
              Original scenario-based practice exams and study tools for AWS DVA-C02/C03, AWS
              Certified AI Practitioner (AIF-C01), and Couchbase Associate Python Developer
              (CB130py).
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link to="/exams" className="no-underline">
                <Button variant="primary" className="min-w-[180px] !px-5 !py-2.5">
                  Start an Exam
                </Button>
              </Link>
              <Link to="/syllabus" className="no-underline">
                <Button variant="secondary" className="min-w-[180px] !px-5 !py-2.5">
                  Browse Syllabus
                </Button>
              </Link>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-6 inline-flex items-center gap-2 text-sm text-text-subtle"
            >
              <Sparkles className="h-4 w-4 text-primary" aria-hidden />
              Not affiliated with AWS or Couchbase · Original practice content
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border bg-bg-elevated">
        <div className="container-page grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-20 sm:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <Layers className="h-4 w-4" aria-hidden />
            Why Cert Prep
          </div>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Everything you need to study like the exam
          </h2>
          <p className="mt-4 text-text-muted">
            Timed sessions, domain score reports, and a DVA-focused syllabus that turns every miss
            into a clear next study step.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="card card-hover p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <feature.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold text-text">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-bg-elevated">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-16 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold sm:text-3xl">Ready when you are</h2>
            <p className="mt-3 text-text-muted">
              Launch a practice exam from any course or browse the DVA syllabus by domain. Your
              progress saves automatically.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/exams" className="no-underline">
              <Button variant="primary">Open exam library</Button>
            </Link>
            <Link to="/study" className="no-underline">
              <Button variant="secondary">Open study checklist</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
