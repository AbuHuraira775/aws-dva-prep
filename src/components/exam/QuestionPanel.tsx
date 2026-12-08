import { useState } from 'react';
import { Eye, EyeOff, Flag } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { AttemptAnswer, OptionId, Question } from '@/types/exam';

interface QuestionPanelProps {
  question: Question;
  displayNumber: number;
  total: number;
  answer: AttemptAnswer | undefined;
  onSelectSingle: (optionId: OptionId) => void;
  onToggleMultiple: (optionId: OptionId) => void;
  onToggleFlag: () => void;
}

export function QuestionPanel({
  question,
  displayNumber,
  total,
  answer,
  onSelectSingle,
  onToggleMultiple,
  onToggleFlag,
}: QuestionPanelProps) {
  const selected = new Set(answer?.selectedOptionIds ?? []);
  const order = answer?.shuffledOptionOrder ?? question.options.map((o) => o.id);
  const optionMap = new Map(question.options.map((o) => [o.id, o]));

  const [showAnswer, setShowAnswer] = useState(false);
  const [trackedQuestionId, setTrackedQuestionId] = useState(question.id);
  if (trackedQuestionId !== question.id) {
    setTrackedQuestionId(question.id);
    setShowAnswer(false);
  }

  const correctLetters = order
    .map((optionId, index) => {
      const option = optionMap.get(optionId);
      if (!option?.isCorrect) return null;
      return String.fromCharCode(65 + index);
    })
    .filter((letter): letter is string => Boolean(letter));

  return (
    <div className="card p-5 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-text-muted">
          <span>
            Question <span className="font-semibold text-text">{displayNumber}</span> of {total}
          </span>
          {question.type === 'multiple' && (
            <span className="badge bg-info/10 text-info">
              Select {question.requiredSelections === 2 ? 'two' : question.requiredSelections === 3 ? 'three' : question.requiredSelections}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAnswer((value) => !value)}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors',
              showAnswer
                ? 'border-success/50 bg-success/10 text-success'
                : 'border-border text-text-muted hover:border-border-strong hover:text-text',
            )}
            aria-pressed={showAnswer}
          >
            {showAnswer ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showAnswer ? 'Hide answer' : 'Show answer'}
          </button>
          <button
            type="button"
            onClick={onToggleFlag}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors',
              answer?.flagged
                ? 'border-warning/50 bg-warning/10 text-warning'
                : 'border-border text-text-muted hover:border-border-strong hover:text-text',
            )}
            aria-pressed={Boolean(answer?.flagged)}
          >
            <Flag className="h-4 w-4" />
            {answer?.flagged ? 'Flagged' : 'Mark for review'}
          </button>
        </div>
      </div>

      <h2 className="text-base leading-relaxed font-medium text-text sm:text-lg">
        {question.stem}
      </h2>

      <fieldset className="mt-6 space-y-3">
        <legend className="sr-only">Answer options</legend>
        {order.map((optionId, index) => {
          const option = optionMap.get(optionId);
          if (!option) return null;
          const letter = String.fromCharCode(65 + index);
          const isSelected = selected.has(option.id);
          const inputType = question.type === 'single' ? 'radio' : 'checkbox';
          const revealCorrect = showAnswer && option.isCorrect;

          return (
            <label
              key={option.id}
              className={cn(
                'flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors duration-200',
                revealCorrect
                  ? 'border-success/50 bg-success/10'
                  : isSelected
                    ? 'border-primary bg-primary-soft'
                    : 'border-border bg-bg hover:border-border-strong',
              )}
            >
              <input
                type={inputType}
                name={`question-${question.id}`}
                checked={isSelected}
                onChange={() => {
                  if (question.type === 'single') onSelectSingle(option.id);
                  else onToggleMultiple(option.id);
                }}
                className="mt-1 h-4 w-4 accent-[var(--primary)]"
              />
              <span className="min-w-6 font-semibold text-primary">{letter}.</span>
              <span className="min-w-0 flex-1">
                <span className="text-sm leading-relaxed text-text">{option.text}</span>
                {revealCorrect && (
                  <span className="mt-2 block text-xs font-semibold text-success">
                    Correct answer
                    {option.explanation ? ` · ${option.explanation}` : ''}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </fieldset>

      {showAnswer && (
        <div className="mt-5 rounded-xl border border-success/40 bg-success/10 px-4 py-3 text-sm text-text">
          <div className="font-semibold text-success">
            Answer{correctLetters.length > 1 ? 's' : ''}: {correctLetters.join(', ') || '—'}
          </div>
          {question.overallExplanation && (
            <p className="mt-2 leading-relaxed text-text-muted">{question.overallExplanation}</p>
          )}
        </div>
      )}
    </div>
  );
}
