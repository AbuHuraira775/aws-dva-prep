import { Pie, PieChart, Cell, ResponsiveContainer } from 'recharts';

interface ScoreDonutProps {
  score: number;
  passed: boolean;
}

export function ScoreDonut({ score, passed }: ScoreDonutProps) {
  const clamped = Math.min(1000, Math.max(100, score));
  const progress = ((clamped - 100) / 900) * 100;
  const data = [
    { name: 'score', value: progress },
    { name: 'rest', value: Math.max(0, 100 - progress) },
  ];

  return (
    <div className="relative mx-auto h-48 w-48">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={58}
            outerRadius={78}
            startAngle={90}
            endAngle={-270}
            stroke="none"
          >
            <Cell fill={passed ? 'var(--success)' : 'var(--danger)'} />
            <Cell fill="var(--border)" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display text-3xl font-bold text-text">{score}</div>
        <div className="text-xs text-text-muted">/ 1000</div>
      </div>
    </div>
  );
}
