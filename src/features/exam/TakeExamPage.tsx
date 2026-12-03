import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Grid3X3, ChevronLeft, ChevronRight } from 'lucide-react';
import { ExamTimer } from '@/components/exam/ExamTimer';
import { QuestionPanel } from '@/components/exam/QuestionPanel';
import { QuestionPalette } from '@/components/exam/QuestionPalette';
import { Button } from '@/components/ui/Button';
import { getExamById } from '@/data/exams';
import { useHotkeys } from '@/hooks/useHotkeys';
import { selectExamSession, useExamStore } from '@/stores/examStore';
import { useHistoryStore } from '@/stores/historyStore';
import type { OptionId } from '@/types/exam';

export function TakeExamPage() {
  const { examId = '' } = useParams();
  const navigate = useNavigate();
  const exam = useMemo(() => getExamById(examId), [examId]);
  const session = useExamStore(selectExamSession);
  const selectSingle = useExamStore((s) => s.selectSingle);
  const toggleMultiple = useExamStore((s) => s.toggleMultiple);
  const toggleFlag = useExamStore((s) => s.toggleFlag);
  const setCurrentIndex = useExamStore((s) => s.setCurrentIndex);
  const goNext = useExamStore((s) => s.goNext);
  const goPrev = useExamStore((s) => s.goPrev);
  const enterReview = useExamStore((s) => s.enterReview);
  const submitExam = useExamStore((s) => s.submitExam);
  const clearSession = useExamStore((s) => s.clearSession);
  const addAttempt = useHistoryStore((s) => s.addAttempt);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const questionMap = useMemo(() => {
    const map = new Map(exam?.questions.map((q) => [q.id, q]) ?? []);
    return map;
  }, [exam]);

  const currentQuestionId = session?.questionOrder[session.currentIndex];
  const currentQuestion = currentQuestionId ? questionMap.get(currentQuestionId) : undefined;

  const finalize = useCallback(() => {
    if (!exam || !session) return;
    const attempt = submitExam(exam.questions);
    if (attempt) {
      addAttempt(attempt);
      clearSession();
      navigate(`/results/${attempt.id}`, { replace: true });
    }
  }, [addAttempt, clearSession, exam, navigate, session, submitExam]);

  useEffect(() => {
    if (!exam) return;
    if (!session || session.examId !== exam.id) {
      navigate(`/exams/${exam.id}/intro`, { replace: true });
      return;
    }
    if (session.status === 'reviewing') {
      navigate(`/exams/${exam.id}/review`, { replace: true });
      return;
    }
    if (session.status !== 'in_progress') {
      navigate(`/exams/${exam.id}/intro`, { replace: true });
    }
  }, [exam, navigate, session]);

  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, []);

  const selectByIndex = useCallback(
    (index: number) => {
      if (!currentQuestion || !currentQuestionId) return;
      const order = session?.answers[currentQuestionId]?.shuffledOptionOrder ?? [];
      const optionId = order[index];
      if (!optionId) return;
      if (currentQuestion.type === 'single') selectSingle(currentQuestionId, optionId);
      else toggleMultiple(currentQuestionId, optionId, currentQuestion.requiredSelections);
    },
    [currentQuestion, currentQuestionId, selectSingle, session?.answers, toggleMultiple],
  );

  const hotkeyMap = useMemo(
    () => ({
      '1': () => selectByIndex(0),
      '2': () => selectByIndex(1),
      '3': () => selectByIndex(2),
      '4': () => selectByIndex(3),
      '5': () => selectByIndex(4),
      a: () => selectByIndex(0),
      b: () => selectByIndex(1),
      c: () => selectByIndex(2),
      d: () => selectByIndex(3),
      e: () => selectByIndex(4),
      n: () => goNext(),
      p: () => goPrev(),
      f: () => currentQuestionId && toggleFlag(currentQuestionId),
      r: () => {
        enterReview();
        navigate(`/exams/${examId}/review`);
      },
    }),
    [currentQuestionId, enterReview, examId, goNext, goPrev, navigate, selectByIndex, toggleFlag],
  );

  useHotkeys(Boolean(session?.status === 'in_progress'), hotkeyMap);

  if (!exam || !session || !currentQuestion || !currentQuestionId) {
    return (
      <div className="container-page py-20 text-center text-text-muted">Loading exam session…</div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-bg">
      <div className="sticky top-16 z-40 border-b border-border bg-bg/95 backdrop-blur">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3">
          <div>
            <div className="text-xs uppercase tracking-wide text-text-subtle">{exam.code}</div>
            <div className="font-semibold text-text">{exam.title}</div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-sm text-text-muted">
              {session.currentIndex + 1} / {session.questionOrder.length}
            </div>
            <ExamTimer endsAt={session.endsAt} onExpire={finalize} />
            <Button variant="ghost" className="px-3" onClick={() => setPaletteOpen((v) => !v)}>
              <Grid3X3 className="h-4 w-4" />
              Palette
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                enterReview();
                navigate(`/exams/${exam.id}/review`);
              }}
            >
              End Exam
            </Button>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-6 py-6 lg:grid-cols-[1fr_280px]">
        <div>
          <QuestionPanel
            question={currentQuestion}
            displayNumber={session.currentIndex + 1}
            total={session.questionOrder.length}
            answer={session.answers[currentQuestionId]}
            onSelectSingle={(optionId: OptionId) => selectSingle(currentQuestionId, optionId)}
            onToggleMultiple={(optionId: OptionId) =>
              toggleMultiple(currentQuestionId, optionId, currentQuestion.requiredSelections)
            }
            onToggleFlag={() => toggleFlag(currentQuestionId)}
          />

          <div className="mt-4 flex items-center justify-between">
            <Button variant="secondary" onClick={goPrev} disabled={session.currentIndex === 0}>
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="primary"
              onClick={goNext}
              disabled={session.currentIndex >= session.questionOrder.length - 1}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <aside className={`card h-fit p-4 ${paletteOpen ? 'block' : 'hidden lg:block'}`}>
          <h2 className="mb-3 text-sm font-semibold">Question palette</h2>
          <QuestionPalette
            questionOrder={session.questionOrder}
            currentIndex={session.currentIndex}
            answers={session.answers}
            onJump={setCurrentIndex}
          />
          <p className="mt-4 text-xs text-text-subtle">
            Shortcuts: 1–5 / A–E select · N/P navigate · F flag · R review
          </p>
          <Link to="/exams" className="mt-4 inline-block text-xs">
            Leave exam library (progress saved)
          </Link>
        </aside>
      </div>
    </div>
  );
}
