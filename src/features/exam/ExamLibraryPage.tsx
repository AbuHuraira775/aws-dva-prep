import { COURSE_GROUPS, EXAM_CATALOG } from '@/data/exams/catalog';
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
  if (activeExamId === examId && activeStatus === 'paused') {
    return 'paused';
  }
  if (
    activeExamId === examId &&
    (activeStatus === 'in_progress' || activeStatus === 'reviewing')
  ) {
    return 'in_progress';
  }
  if (attemptCount > 0) return 'completed';
  return 'not_started';
}

export function ExamLibraryPage() {
  const session = useExamStore(selectExamSession);
  const attempts = useHistoryStore(selectAttempts);
  const getBestScore = useHistoryStore((s) => s.getBestScore);

  const totalQuestions = EXAM_CATALOG.reduce((sum, exam) => sum + exam.questionCount, 0);

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mb-10 max-w-2xl">
        <Badge tone="primary" className="mb-3">
          Exam library
        </Badge>
        <h1 className="text-3xl font-bold sm:text-4xl">Practice courses</h1>
        <p className="mt-3 text-text-muted">
          {COURSE_GROUPS.length} courses · {EXAM_CATALOG.length} exams · {totalQuestions} questions.
          AWS-style launch flow with autosave if you refresh.
        </p>
      </div>

      <div className="space-y-12">
        {COURSE_GROUPS.map((course) => {
          const exams = EXAM_CATALOG.filter((exam) => exam.series === course.id);
          if (exams.length === 0) return null;

          return (
            <section key={course.id}>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge tone="muted">{course.provider}</Badge>
                    {course.tier && <Badge tone="primary">{course.tier}</Badge>}
                    {course.unofficial && <Badge tone="aws">Unofficial</Badge>}
                  </div>
                  <h2 className="text-xl font-semibold">{course.title}</h2>
                  <p className="mt-1 text-sm text-text-muted">{course.description}</p>
                </div>
              </div>

              {course.unofficial && (
                <div className="mb-5 rounded-xl border border-[rgba(255,153,0,0.35)] bg-[rgba(255,153,0,0.08)] px-4 py-3 text-sm text-text">
                  Unofficial practice – not affiliated with {course.provider}. For learning only.
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {exams.map((exam) => {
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
          );
        })}
      </div>
    </div>
  );
}
