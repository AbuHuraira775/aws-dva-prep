import { EXAM_CATALOG } from '@/data/exams/catalog';
import { ExamCard, type ExamCardStatus } from '@/components/exam/ExamCard';
import { Badge } from '@/components/ui/Badge';
import { selectExamSession, useExamStore } from '@/stores/examStore';
import { selectAttempts, useHistoryStore } from '@/stores/historyStore';

function resolveStatus(
  examId: string,
  activeExamId: string | undefined,
  activeStatus: string | undefined,
  attemptCount: number,
): ExamCardStatus {
  if (activeExamId === examId && (activeStatus === 'in_progress' || activeStatus === 'reviewing')) {
    return 'in_progress';
  }
  if (attemptCount > 0) return 'completed';
  return 'not_started';
}

export function ExamLibraryPage() {
  const session = useExamStore(selectExamSession);
  const attempts = useHistoryStore(selectAttempts);
  const getBestScore = useHistoryStore((s) => s.getBestScore);

  const groups = [
    {
      title: 'DVA-C02 – Past Exam Pattern Practice',
      description: 'Official-blueprint aligned practice with gradually increasing difficulty.',
      exams: EXAM_CATALOG.filter((e) => e.series === 'dva-c02'),
    },
    {
      title: 'DVA-C03 – Predicted Exams (Unofficial)',
      description: 'Unofficial prediction – not affiliated with AWS.',
      exams: EXAM_CATALOG.filter((e) => e.series === 'dva-c03'),
      unofficial: true,
    },
  ] as const;

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mb-10 max-w-2xl">
        <Badge tone="primary" className="mb-3">
          Exam library
        </Badge>
        <h1 className="text-3xl font-bold sm:text-4xl">Practice exams</h1>
        <p className="mt-3 text-text-muted">
          Six full-length exams · 65 questions · 130 minutes · AWS-style launch flow. Progress
          autosaves if you refresh.
        </p>
      </div>

      <div className="space-y-12">
        {groups.map((group) => (
          <section key={group.title}>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{group.title}</h2>
                <p className="mt-1 text-sm text-text-muted">{group.description}</p>
              </div>
              {'unofficial' in group && group.unofficial && (
                <Badge tone="aws">Unofficial prediction</Badge>
              )}
            </div>

            {'unofficial' in group && group.unofficial && (
              <div className="mb-5 rounded-xl border border-[rgba(255,153,0,0.35)] bg-[rgba(255,153,0,0.08)] px-4 py-3 text-sm text-text">
                Unofficial prediction – not affiliated with AWS. These exams emphasize likely newer
                developer topics and are for practice only.
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {group.exams.map((exam) => {
                const examAttempts = attempts.filter((a) => a.examId === exam.id);
                return (
                  <ExamCard
                    key={exam.id}
                    exam={exam}
                    bestScore={getBestScore(exam.id)}
                    attempts={examAttempts.length}
                    status={resolveStatus(
                      exam.id,
                      session?.examId,
                      session?.status,
                      examAttempts.length,
                    )}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
