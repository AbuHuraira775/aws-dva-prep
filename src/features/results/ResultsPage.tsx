import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Bookmark, Check, X } from 'lucide-react';
import { DomainBars } from '@/components/charts/DomainBars';
import { ScoreDonut } from '@/components/charts/ScoreDonut';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getExamById } from '@/data/exams';
import { DOMAIN_LABELS } from '@/lib/domains';
import { formatDuration } from '@/lib/time';
import { isAnswerCorrect } from '@/lib/scoring';
import { useExamStore } from '@/stores/examStore';
import { selectAttempts, useHistoryStore } from '@/stores/historyStore';
import { selectBookmarks, useProgressStore } from '@/stores/progressStore';
import type { OptionId } from '@/types/exam';

type ResultFilter = 'all' | 'correct' | 'incorrect' | 'unanswered' | 'flagged';

export function ResultsPage() {
  const { attemptId = '' } = useParams();
  const navigate = useNavigate();
  const attempts = useHistoryStore(selectAttempts);
  const attempt = attempts.find((a) => a.id === attemptId);
  const exam = attempt ? getExamById(attempt.examId) : undefined;
  const startIntro = useExamStore((s) => s.startIntro);
  const bookmarks = useProgressStore(selectBookmarks);
  const toggleBookmark = useProgressStore((s) => s.toggleBookmark);
  const [filter, setFilter] = useState<ResultFilter>('all');
  const [mistakesOnly, setMistakesOnly] = useState(false);

  const questionMap = useMemo(() => {
    return new Map(exam?.questions.map((q) => [q.id, q]) ?? []);
  }, [exam]);

  const answerMap = useMemo(() => {
    const map = new Map(attempt?.answers.map((a) => [a.questionId, a]) ?? []);
    return map;
  }, [attempt]);

  if (!attempt || !exam) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold">Result not found</h1>
        <Link to="/history" className="mt-4 inline-block">
          View history
        </Link>
      </div>
    );
  }

  const rows = attempt.questionOrder
    .map((questionId, index) => {
      const question = questionMap.get(questionId);
      const answer = answerMap.get(questionId);
      if (!question) return null;
      const selected = answer?.selectedOptionIds ?? [];
      const unanswered = selected.length === 0;
      const correct = !unanswered && isAnswerCorrect(question, selected);
      return {
        index,
        question,
        answer,
        unanswered,
        correct,
        flagged: Boolean(answer?.flagged),
      };
    })
    .filter((row): row is NonNullable<typeof row> => row !== null)
    .filter((row) => {
      if (mistakesOnly) return !row.correct;
      if (filter === 'correct') return row.correct;
      if (filter === 'incorrect') return !row.correct && !row.unanswered;
      if (filter === 'unanswered') return row.unanswered;
      if (filter === 'flagged') return row.flagged;
      return true;
    });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone={attempt.passed ? 'success' : 'danger'}>
            {attempt.passed ? 'PASS' : 'FAIL'}
          </Badge>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{exam.title} results</h1>
          <p className="mt-2 text-text-muted">
            Time taken {formatDuration(attempt.durationMs)} · {attempt.correctCount} correct ·{' '}
            {attempt.incorrectCount} incorrect · {attempt.unansweredCount} unanswered
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              startIntro(exam.id);
              navigate(`/exams/${exam.id}/intro`);
            }}
          >
            Retake exam
          </Button>
          <Button variant="primary" onClick={() => setMistakesOnly((v) => !v)}>
            {mistakesOnly ? 'Show all answers' : 'Review only mistakes'}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="card p-6 text-center">
          <ScoreDonut score={attempt.scaledScore} passed={attempt.passed} />
          <p className="mt-2 text-sm text-text-muted">
            Scaled score = 100 + round((correct scored / total scored) × 900)
          </p>
          <p className="mt-1 text-sm font-semibold text-text">
            {attempt.correctScored}/{attempt.totalScored} scored correct
          </p>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold">Domain breakdown</h2>
          <p className="mt-1 text-sm text-text-muted">
            Strong ≥ 70% · Needs work &lt; 70% (exam-style guidance)
          </p>
          <div className="mt-4">
            <DomainBars scores={attempt.domainScores} />
          </div>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {attempt.domainScores.map((score) => (
              <li
                key={score.domain}
                className="rounded-xl border border-border bg-bg px-3 py-2 text-sm"
              >
                <div className="font-medium text-text">{DOMAIN_LABELS[score.domain]}</div>
                <div className="text-text-muted">
                  {score.percentage}% · {score.label}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">Answer review</h2>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', 'All'],
                ['correct', 'Correct'],
                ['incorrect', 'Incorrect'],
                ['unanswered', 'Unanswered'],
                ['flagged', 'Flagged'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setMistakesOnly(false);
                  setFilter(value);
                }}
                className={`rounded-xl border px-3 py-1.5 text-sm ${
                  !mistakesOnly && filter === value
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border text-text-muted'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {(filter !== 'all' || mistakesOnly) && (
          <div className="mb-5 rounded-xl border border-border bg-surface p-4">
            <p className="mb-3 text-sm text-text-muted">
              {mistakesOnly
                ? 'Mistake'
                : filter === 'correct'
                  ? 'Correct'
                  : filter === 'incorrect'
                    ? 'Incorrect'
                    : filter === 'unanswered'
                      ? 'Unanswered'
                      : 'Flagged'}{' '}
              question numbers ({rows.length})
            </p>
            {rows.length === 0 ? (
              <p className="text-sm text-text-subtle">No questions in this filter.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {rows.map(({ index }) => (
                  <a
                    key={index}
                    href={`#result-q-${index + 1}`}
                    className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-border px-2.5 text-sm font-medium text-text no-underline hover:border-primary hover:text-primary"
                  >
                    {index + 1}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="space-y-4">
          {rows.map(({ index, question, answer, correct, unanswered }) => {
            const selected = new Set(answer?.selectedOptionIds ?? []);
            const displayOrder = answer?.shuffledOptionOrder ?? question.options.map((o) => o.id);
            const optionMap = new Map(question.options.map((o) => [o.id, o]));
            const bookmarked = bookmarks.includes(question.id);

            return (
              <article id={`result-q-${index + 1}`} key={question.id} className="card scroll-mt-24 p-5">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-text-muted">Q{index + 1}</span>
                    {unanswered ? (
                      <Badge tone="warning">Unanswered</Badge>
                    ) : correct ? (
                      <Badge tone="success" className="inline-flex items-center gap-1">
                        <Check className="h-3 w-3" /> Correct
                      </Badge>
                    ) : (
                      <Badge tone="danger" className="inline-flex items-center gap-1">
                        <X className="h-3 w-3" /> Incorrect
                      </Badge>
                    )}
                    <Badge tone="muted">{DOMAIN_LABELS[question.domain]}</Badge>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(question.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-sm ${
                      bookmarked ? 'text-primary' : 'text-text-muted'
                    }`}
                    aria-pressed={bookmarked}
                  >
                    <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                    Bookmark
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-text sm:text-base">{question.stem}</p>

                <ul className="mt-4 space-y-2">
                  {displayOrder.map((optionId, optIndex) => {
                    const option = optionMap.get(optionId as OptionId);
                    if (!option) return null;
                    const letter = String.fromCharCode(65 + optIndex);
                    const userPicked = selected.has(option.id);
                    return (
                      <li
                        key={option.id}
                        className={`rounded-xl border px-3 py-3 text-sm ${
                          option.isCorrect
                            ? 'border-success/40 bg-success/10'
                            : userPicked
                              ? 'border-danger/40 bg-danger/10'
                              : 'border-border bg-bg'
                        }`}
                      >
                        <div className="font-medium text-text">
                          {letter}. {option.text}
                          {option.isCorrect ? ' ✔' : userPicked ? ' ✘' : ''}
                        </div>
                        <p className="mt-1 text-text-muted">{option.explanation}</p>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-4 text-sm text-text-muted">{question.overallExplanation}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  {question.topicTags.map((tag) => (
                    <Link key={tag} to={`/syllabus/${tag}`}>
                      Related: {tag}
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
