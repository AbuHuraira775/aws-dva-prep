import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { QuestionPalette } from '@/components/exam/QuestionPalette';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { getExamById } from '@/data/exams';
import { countAnswerStates } from '@/lib/scoring';
import { selectExamSession, useExamStore } from '@/stores/examStore';
import { useHistoryStore } from '@/stores/historyStore';

type ReviewFilter = 'all' | 'unanswered' | 'flagged';

export function ExamReviewPage() {
  const { examId = '' } = useParams();
  const navigate = useNavigate();
  const exam = useMemo(() => getExamById(examId), [examId]);
  const session = useExamStore(selectExamSession);
  const setCurrentIndex = useExamStore((s) => s.setCurrentIndex);
  const resumeTaking = useExamStore((s) => s.resumeTaking);
  const submitExam = useExamStore((s) => s.submitExam);
  const clearSession = useExamStore((s) => s.clearSession);
  const addAttempt = useHistoryStore((s) => s.addAttempt);
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!exam || !session || session.examId !== exam.id) {
    return (
      <div className="container-page py-20 text-center">
        <p className="text-text-muted">No active exam session to review.</p>
        <Link to="/exams" className="mt-4 inline-block">
          Back to exams
        </Link>
      </div>
    );
  }

  const counts = countAnswerStates(session.questionOrder, session.answers);

  const rows = session.questionOrder
    .map((questionId, index) => {
      const answer = session.answers[questionId];
      const answered = (answer?.selectedOptionIds.length ?? 0) > 0;
      const flagged = Boolean(answer?.flagged);
      return { questionId, index, answered, flagged };
    })
    .filter((row) => {
      if (filter === 'unanswered') return !row.answered;
      if (filter === 'flagged') return row.flagged;
      return true;
    });

  const submit = () => {
    const attempt = submitExam(exam.questions);
    if (attempt) {
      addAttempt(attempt);
      clearSession();
      navigate(`/results/${attempt.id}`, { replace: true });
    }
  };

  return (
    <div className="h-full overflow-y-auto">
    <div className="container-page py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Review before submit</h1>
          <p className="mt-2 text-text-muted">
            {counts.answered} answered · {counts.unanswered} unanswered · {counts.flagged} flagged
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              resumeTaking();
              navigate(`/exams/${exam.id}/take`);
            }}
          >
            Return to exam
          </Button>
          <Button onClick={() => setConfirmOpen(true)}>Submit exam</Button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ['all', 'All'],
            ['unanswered', 'Unanswered'],
            ['flagged', 'Flagged'],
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

      <div className="card p-5">
        <QuestionPalette
          questionOrder={rows.map((r) => r.questionId)}
          currentIndex={-1}
          answers={session.answers}
          onJump={(filteredIndex) => {
            const row = rows[filteredIndex];
            if (!row) return;
            setCurrentIndex(row.index);
            resumeTaking();
            navigate(`/exams/${exam.id}/take`);
          }}
        />

        <ul className="mt-6 divide-y divide-border">
          {rows.map((row) => (
            <li
              key={row.questionId}
              className="flex items-center justify-between gap-3 py-3 text-sm"
            >
              <div>
                <span className="font-semibold text-text">Question {row.index + 1}</span>
                <span className="ml-3 text-text-muted">
                  {row.answered ? 'Answered' : 'Unanswered'}
                  {row.flagged ? ' · Flagged' : ''}
                </span>
              </div>
              <Button
                variant="ghost"
                className="px-3 py-1.5"
                onClick={() => {
                  setCurrentIndex(row.index);
                  resumeTaking();
                  navigate(`/exams/${exam.id}/take`);
                }}
              >
                Jump
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Submit exam?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Keep reviewing
            </Button>
            <Button onClick={submit}>Confirm submit</Button>
          </>
        }
      >
        {counts.unanswered > 0 ? (
          <p>
            You still have <strong className="text-warning">{counts.unanswered} unanswered</strong>{' '}
            question(s). Unanswered items count as incorrect. Submit anyway?
          </p>
        ) : (
          <p>All questions have an answer. Submit your exam for scoring?</p>
        )}
      </Modal>
    </div>
    </div>
  );
}
