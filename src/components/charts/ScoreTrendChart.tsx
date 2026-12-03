import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from 'recharts';
import { PASSING_SCORE } from '@/lib/domains';
import type { ExamAttempt } from '@/types/exam';

interface ScoreTrendChartProps {
  attempts: ExamAttempt[];
}

export function ScoreTrendChart({ attempts }: ScoreTrendChartProps) {
  const data = [...attempts].reverse().map((attempt, index) => ({
    index: index + 1,
    score: attempt.scaledScore,
    label: new Date(attempt.submittedAt).toLocaleDateString(),
    examId: attempt.examId,
  }));

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border text-sm text-text-muted">
        Complete an exam to see your score trend.
      </div>
    );
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="index" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
          <YAxis domain={[100, 1000]} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              color: 'var(--text)',
            }}
            formatter={(value) => [String(value), 'Scaled score']}
            labelFormatter={(_, payload) => {
              const point = payload?.[0]?.payload as
                { label?: string; examId?: string } | undefined;
              return `${point?.label ?? ''} · ${point?.examId ?? ''}`;
            }}
          />
          <ReferenceLine
            y={PASSING_SCORE}
            stroke="var(--primary)"
            strokeDasharray="4 4"
            label={{ value: '720 pass', fill: 'var(--text-muted)', fontSize: 12 }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="var(--primary)"
            strokeWidth={3}
            dot={{ r: 4, fill: 'var(--primary)' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
