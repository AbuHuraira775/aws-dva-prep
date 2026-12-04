import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Plus, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TrackSwitcher } from '@/components/syllabus/TrackSwitcher';
import {
  DOMAIN_LABELS,
  getDomainOrderForTrack,
  SYLLABUS_TRACK_META,
} from '@/lib/domains';
import { getServicesByDomain, getServicesByTrack } from '@/data/syllabus';
import { selectAttempts, useHistoryStore } from '@/stores/historyStore';
import { selectCustomTasks, selectStudiedServices, useProgressStore } from '@/stores/progressStore';
import { selectSyllabusTrack, useUiStore } from '@/stores/uiStore';
import type { ExamDomain } from '@/types/exam';

type StudyFilter = 'all' | 'pending' | 'done';

export function StudyPage() {
  const studied = useProgressStore(selectStudiedServices);
  const customTasks = useProgressStore(selectCustomTasks);
  const toggleStudied = useProgressStore((s) => s.toggleStudied);
  const addCustomTask = useProgressStore((s) => s.addCustomTask);
  const updateCustomTask = useProgressStore((s) => s.updateCustomTask);
  const deleteCustomTask = useProgressStore((s) => s.deleteCustomTask);
  const getStreak = useProgressStore((s) => s.getStreak);
  const attempts = useHistoryStore(selectAttempts);
  const track = useUiStore(selectSyllabusTrack);
  const domains = getDomainOrderForTrack(track);
  const trackServices = getServicesByTrack(track);
  const trackMeta = SYLLABUS_TRACK_META[track];

  const [filter, setFilter] = useState<StudyFilter>('all');
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const streak = getStreak();

  const recommended = useMemo(() => {
    const domainAverages = domains.map((domain) => {
      const values = attempts
        .map((attempt) => attempt.domainScores.find((d) => d.domain === domain)?.percentage)
        .filter((value): value is number => typeof value === 'number');
      const average =
        values.length === 0 ? 100 : values.reduce((sum, value) => sum + value, 0) / values.length;
      return { domain, average };
    }).sort((a, b) => a.average - b.average);

    const weakest = domainAverages[0]?.domain ?? domains[0]!;
    const nextService =
      getServicesByDomain(weakest, track).find((service) => !studied.includes(service.slug)) ??
      trackServices.find((service) => !studied.includes(service.slug));

    return { weakest, nextService };
  }, [attempts, studied, domains, track, trackServices]);

  const overallDone = trackServices.filter((service) => studied.includes(service.slug)).length;
  const overallTotal = trackServices.length;
  const overallPct = Math.round((overallDone / Math.max(overallTotal, 1)) * 100);

  const domainProgress = domains.map((domain) => {
    const services = getServicesByDomain(domain, track);
    const done = services.filter((service) => studied.includes(service.slug)).length;
    return {
      domain,
      services: services.filter((service) => {
        const isDone = studied.includes(service.slug);
        if (filter === 'pending') return !isDone;
        if (filter === 'done') return isDone;
        return true;
      }),
      done,
      total: services.length,
      pct: services.length === 0 ? 0 : Math.round((done / services.length) * 100),
    };
  });

  const visibleCustom = customTasks.filter((task) => {
    if (filter === 'pending') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="primary" className="mb-3">
            Study checklist
          </Badge>
          <h1 className="text-3xl font-bold sm:text-4xl">Study plan</h1>
          <p className="mt-2 max-w-2xl text-text-muted">
            Track {trackMeta.label} syllabus topics, custom tasks, and your streak. Progress
            persists in this browser.
          </p>
        </div>
        <div className="card flex items-center gap-3 px-4 py-3">
          <Flame className="h-5 w-5 text-primary" aria-hidden />
          <div>
            <div className="text-xs uppercase tracking-wide text-text-subtle">Study streak</div>
            <div className="font-display text-2xl font-bold text-text">
              {streak} day{streak === 1 ? '' : 's'}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <TrackSwitcher />
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="card p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-semibold">{trackMeta.label} syllabus</span>
            <span className="text-text-muted">
              {overallDone}/{overallTotal} · {overallPct}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-border">
            <div className="h-full bg-primary" style={{ width: `${overallPct}%` }} />
          </div>
        </div>
        <div className="card p-5">
          <div className="text-xs uppercase tracking-wide text-text-subtle">Recommended next</div>
          <p className="mt-1 text-sm text-text-muted">
            Weakest domain from history: {DOMAIN_LABELS[recommended.weakest as ExamDomain]}
          </p>
          {recommended.nextService ? (
            <Link
              to={`/syllabus/${recommended.nextService.slug}`}
              className="mt-2 inline-block text-sm font-semibold"
            >
              Study {recommended.nextService.name} →
            </Link>
          ) : (
            <p className="mt-2 text-sm text-success">All syllabus topics marked studied.</p>
          )}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            ['all', 'All'],
            ['pending', 'Pending'],
            ['done', 'Done'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-xl border px-3 py-1.5 text-sm ${
              filter === value
                ? 'border-primary bg-primary-soft text-primary'
                : 'border-border text-text-muted'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {domainProgress.map((group) => (
          <section key={group.domain} className="card p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">{DOMAIN_LABELS[group.domain]}</h2>
              <span className="text-sm text-text-muted">
                {group.done}/{group.total} · {group.pct}%
              </span>
            </div>
            <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-border">
              <div className="h-full bg-primary" style={{ width: `${group.pct}%` }} />
            </div>
            <ul className="space-y-2">
              {group.services.map((service) => {
                const done = studied.includes(service.slug);
                return (
                  <li key={service.slug} className="flex items-center justify-between gap-3">
                    <label className="flex cursor-pointer items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleStudied(service.slug)}
                        className="h-4 w-4 accent-[var(--primary)]"
                      />
                      <span className={done ? 'text-text-muted line-through' : 'text-text'}>
                        {service.name}
                      </span>
                    </label>
                    <Link to={`/syllabus/${service.slug}`} className="text-xs no-underline">
                      Open
                    </Link>
                  </li>
                );
              })}
              {group.services.length === 0 && (
                <li className="text-sm text-text-subtle">No topics in this filter.</li>
              )}
            </ul>
          </section>
        ))}

        <section className="card p-5">
          <h2 className="text-lg font-semibold">Custom tasks</h2>
          <form
            className="mt-4 flex flex-wrap gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              addCustomTask(newTask);
              setNewTask('');
            }}
          >
            <input
              value={newTask}
              onChange={(event) => setNewTask(event.target.value)}
              placeholder="Add custom task…"
              className="min-w-[220px] flex-1 rounded-xl border border-border bg-bg px-3 py-2 text-sm text-text outline-none focus:border-primary"
              aria-label="New custom task"
            />
            <Button type="submit" variant="primary">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </form>

          <ul className="mt-4 space-y-2">
            {visibleCustom.map((task) => (
              <li
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-bg px-3 py-2"
              >
                {editingId === task.id ? (
                  <form
                    className="flex flex-1 flex-wrap gap-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      updateCustomTask(task.id, { title: editingTitle.trim() || task.title });
                      setEditingId(null);
                    }}
                  >
                    <input
                      value={editingTitle}
                      onChange={(event) => setEditingTitle(event.target.value)}
                      className="min-w-[180px] flex-1 rounded-lg border border-border bg-surface px-2 py-1 text-sm"
                      aria-label="Edit task title"
                    />
                    <Button type="submit" variant="secondary" className="px-3 py-1.5">
                      Save
                    </Button>
                  </form>
                ) : (
                  <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => updateCustomTask(task.id, { done: !task.done })}
                      className="h-4 w-4 accent-[var(--primary)]"
                    />
                    <span className={task.done ? 'text-text-muted line-through' : 'text-text'}>
                      {task.title}
                    </span>
                  </label>
                )}
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    className="px-2 py-1"
                    aria-label="Edit task"
                    onClick={() => {
                      setEditingId(task.id);
                      setEditingTitle(task.title);
                    }}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    className="px-2 py-1"
                    aria-label="Delete task"
                    onClick={() => deleteCustomTask(task.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            ))}
            {visibleCustom.length === 0 && (
              <li className="text-sm text-text-subtle">No custom tasks in this filter.</li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
