import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Flag, Grid3X3, Keyboard, Timer } from 'lucide-react';
import { getExamById } from '@/data/exams';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { selectExamSession, useExamStore } from '@/stores/examStore';

const AGREEMENT = `CERT PREP PRACTICE CANDIDATE AGREEMENT (SIMULATION)

This is a practice examination simulation provided by Cert Prep. It is NOT an official Amazon Web Services (AWS) certification exam and is NOT administered by Pearson VUE or AWS Training and Certification.

By continuing, you acknowledge that:
1. All questions and explanations are original practice content created for learning purposes.
2. This simulation mimics aspects of the real exam interface (timer, navigation, review, and scoring style) to help you prepare.
3. You will not attempt to copy, redistribute, or represent this content as official AWS exam material.
4. Results shown here do not constitute an official exam score and cannot be used for certification.
5. You agree to treat the practice session seriously: work independently, avoid unauthorized aids, and use the timer as intended.

Cert Prep is not affiliated with Amazon Web Services, Inc. AWS and related marks are trademarks of Amazon.com, Inc. or its affiliates.

If you do not agree, do not begin the practice exam.`;

export function ExamIntroPage() {
  const { examId = '' } = useParams();
  const navigate = useNavigate();
  const exam = useMemo(() => getExamById(examId), [examId]);
  const session = useExamStore(selectExamSession);
  const startIntro = useExamStore((s) => s.startIntro);
  const setIntroStep = useExamStore((s) => s.setIntroStep);
  const toggleChecklist = useExamStore((s) => s.toggleChecklist);
  const setAgreementAccepted = useExamStore((s) => s.setAgreementAccepted);
  const setTutorialStep = useExamStore((s) => s.setTutorialStep);
  const beginExam = useExamStore((s) => s.beginExam);
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (!exam) return;
    if (!session || session.examId !== exam.id || session.status === 'submitted') {
      startIntro(exam.id);
    }
  }, [exam, session, startIntro]);

  useEffect(() => {
    if (!exam || countdown === null) return;
    if (countdown === 0) {
      beginExam(exam.questions, exam.durationMinutes);
      navigate(`/exams/${exam.id}/take`, { replace: true });
      return;
    }
    const id = window.setTimeout(() => setCountdown((c) => (c === null ? null : c - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [countdown, beginExam, exam, navigate]);

  if (!exam) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold">Exam not found</h1>
        <Link to="/exams" className="mt-4 inline-block">
          Back to exams
        </Link>
      </div>
    );
  }

  const step = session?.introStep ?? 1;
  const checklist = session?.checklist ?? {
    quiet: false,
    noNotes: false,
    internet: false,
    timer: false,
  };
  const checklistReady = Object.values(checklist).every(Boolean);
  const agreementAccepted = session?.agreementAccepted ?? false;
  const tutorialStep = session?.tutorialStep ?? 0;

  const launchExam = () => {
    setCountdown(3);
  };

  return (
    <div className="container-page py-10 sm:py-14">
      {exam.unofficial && (
        <div className="mb-6 rounded-xl border border-[rgba(255,153,0,0.35)] bg-[rgba(255,153,0,0.08)] px-4 py-3 text-sm">
          Unofficial prediction – not affiliated with AWS.
        </div>
      )}

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="primary">Step {step} of 5</Badge>
          <h1 className="mt-3 text-3xl font-bold">{exam.title}</h1>
        </div>
        <Link to="/exams" className="no-underline">
          <Button variant="ghost">Exit</Button>
        </Link>
      </div>

      <div className="card mx-auto max-w-3xl p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <h2 className="text-xl font-semibold">Exam overview</h2>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-subtle">Exam</dt>
                  <dd className="mt-1 font-medium">{exam.title}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-subtle">Code</dt>
                  <dd className="mt-1 font-medium">{exam.code}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-subtle">Duration</dt>
                  <dd className="mt-1 font-medium">{exam.durationMinutes} minutes</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-subtle">Questions</dt>
                  <dd className="mt-1 font-medium">
                    {exam.questionCount}
                    {exam.questions.filter((q) => !q.isScored).length > 0
                      ? ` (${exam.questions.filter((q) => q.isScored).length} scored + ${exam.questions.filter((q) => !q.isScored).length} unscored)`
                      : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-subtle">
                    Passing score
                  </dt>
                  <dd className="mt-1 font-medium">{exam.passingScore} / 1000 scaled</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-subtle">
                    Question types
                  </dt>
                  <dd className="mt-1 font-medium">Multiple choice · Multiple response</dd>
                </div>
              </dl>
              <p className="mt-6 text-sm text-text-muted">
                {exam.questions.some((q) => !q.isScored)
                  ? 'Unscored questions are not identified during the exam. '
                  : ''}
                You can pause anytime; remaining time freezes until you resume. Progress also
                autosaves across refresh.
              </p>
              <div className="mt-8 flex justify-end">
                <Button onClick={() => setIntroStep(2)}>Continue</Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="checklist"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <h2 className="text-xl font-semibold">Pre-exam checklist</h2>
              <p className="mt-2 text-sm text-text-muted">
                All items must be confirmed before continuing.
              </p>
              <ul className="mt-6 space-y-3">
                {(
                  [
                    ['quiet', 'I am in a quiet environment free from distractions'],
                    ['noNotes', 'I will not use notes, documentation, or another device'],
                    ['internet', 'My internet connection is stable'],
                    ['timer', 'I understand I can pause and resume with remaining time preserved'],
                  ] as const
                ).map(([key, label]) => (
                  <li key={key}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-bg px-4 py-3 hover:border-border-strong">
                      <input
                        type="checkbox"
                        checked={checklist[key]}
                        onChange={() => toggleChecklist(key)}
                        className="mt-1 h-4 w-4 accent-[var(--primary)]"
                      />
                      <span className="text-sm text-text">{label}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex justify-between">
                <Button variant="secondary" onClick={() => setIntroStep(1)}>
                  Back
                </Button>
                <Button disabled={!checklistReady} onClick={() => setIntroStep(3)}>
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="agreement"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <h2 className="text-xl font-semibold">Candidate agreement</h2>
              <div className="mt-4 max-h-64 overflow-y-auto rounded-xl border border-border bg-bg p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-text-muted">
                {AGREEMENT}
              </div>
              <label className="mt-4 flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={agreementAccepted}
                  onChange={(e) => setAgreementAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[var(--primary)]"
                />
                <span className="text-sm">I accept this practice simulation agreement</span>
              </label>
              <div className="mt-8 flex justify-between">
                <Button variant="secondary" onClick={() => setIntroStep(2)}>
                  Back
                </Button>
                <Button disabled={!agreementAccepted} onClick={() => setIntroStep(4)}>
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="tutorial"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <h2 className="text-xl font-semibold">Interactive tutorial</h2>
              <p className="mt-2 text-sm text-text-muted">Screen {tutorialStep + 1} of 3</p>
              <div className="mt-6 rounded-xl border border-border bg-bg p-5">
                {tutorialStep === 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-semibold text-text">
                      <CheckCircle2 className="h-5 w-5 text-primary" /> Selecting answers
                    </div>
                    <p className="text-sm text-text-muted">
                      Single-answer questions use radio buttons. Multiple-response questions ask you
                      to choose TWO or THREE options and enforce the limit. Use keys 1–5 or A–E.
                    </p>
                  </div>
                )}
                {tutorialStep === 1 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-semibold text-text">
                      <Flag className="h-5 w-5 text-primary" /> Flag & palette
                    </div>
                    <p className="text-sm text-text-muted">
                      Press F to mark a question for review. Open the question palette to jump by
                      color: unanswered, answered, flagged, or current.
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="rounded bg-surface px-2 py-1">Unanswered</span>
                      <span className="rounded bg-info/20 px-2 py-1 text-info">Answered</span>
                      <span className="rounded bg-warning/20 px-2 py-1 text-warning">Flagged</span>
                      <span className="rounded bg-primary/20 px-2 py-1 text-primary">Current</span>
                    </div>
                  </div>
                )}
                {tutorialStep === 2 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-semibold text-text">
                      <Timer className="h-5 w-5 text-primary" /> Timer & ending
                    </div>
                    <p className="text-sm text-text-muted">
                      The countdown survives refresh. Pause freezes remaining time so you can leave
                      and resume later. End Exam opens a review screen; when time hits zero the exam
                      submits automatically. Shortcuts: N/P navigate, R open review,{' '}
                      <Keyboard className="inline h-3.5 w-3.5" /> Grid opens palette.
                    </p>
                    <div className="inline-flex items-center gap-2 text-sm text-text">
                      <Grid3X3 className="h-4 w-4 text-primary" /> Question palette · End Exam →
                      Review → Submit
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-8 flex justify-between">
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (tutorialStep === 0) setIntroStep(3);
                    else setTutorialStep(tutorialStep - 1);
                  }}
                >
                  Back
                </Button>
                <Button
                  onClick={() => {
                    if (tutorialStep < 2) setTutorialStep(tutorialStep + 1);
                    else setIntroStep(5);
                  }}
                >
                  {tutorialStep < 2 ? 'Next tip' : 'Continue'}
                </Button>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="begin"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-center"
            >
              <h2 className="text-xl font-semibold">Ready to begin</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-text-muted">
                The timer starts after the countdown. Good luck — treat this like the real exam.
              </p>
              {countdown !== null ? (
                <div className="mt-10 font-display text-7xl font-bold text-primary">
                  {countdown || 'Go'}
                </div>
              ) : (
                <div className="mt-8 flex justify-center gap-3">
                  <Button variant="secondary" onClick={() => setIntroStep(4)}>
                    Back
                  </Button>
                  <Button onClick={launchExam}>Begin Exam</Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
