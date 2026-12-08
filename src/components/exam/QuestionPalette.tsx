import { cn } from '@/lib/cn';
import type { AttemptAnswer } from '@/types/exam';

interface QuestionPaletteProps {
  questionOrder: string[];
  currentIndex: number;
  answers: Record<string, AttemptAnswer>;
  onJump: (index: number) => void;
}

export function QuestionPalette({
  questionOrder,
  currentIndex,
  answers,
  onJump,
}: QuestionPaletteProps) {
  return (
    <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10">
      {questionOrder.map((questionId, index) => {
        const answer = answers[questionId];
        const answered = (answer?.selectedOptionIds.length ?? 0) > 0;
        const flagged = Boolean(answer?.flagged);
        const current = index === currentIndex;

        return (
          <button
            key={questionId}
            type="button"
            onClick={() => onJump(index)}
            className={cn(
              'relative h-10 rounded-full border text-sm font-medium transition-colors duration-200 focus-visible:outline-none',
              current &&
                !flagged &&
                'border-primary bg-primary-soft text-primary',
              flagged && 'border-warning bg-warning/10 text-warning',
              !current &&
                !flagged &&
                answered &&
                'border-info/40 bg-info/10 text-info',
              !current &&
                !flagged &&
                !answered &&
                'border-border bg-bg text-text-muted hover:border-border-strong',
            )}
            aria-label={`Question ${index + 1}${answered ? ', answered' : ', unanswered'}${flagged ? ', flagged' : ''}${current ? ', current' : ''}`}
            aria-current={current ? 'true' : undefined}
          >
            {index + 1}
          </button>
        );
      })}
    </div>
  );
}
