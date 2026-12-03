import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts';
import { DOMAIN_SHORT_LABELS, DOMAIN_WEIGHTS } from '@/lib/domains';
import type { DomainScore } from '@/types/exam';

interface DomainBarsProps {
  scores: DomainScore[];
}

export function DomainBars({ scores }: DomainBarsProps) {
  const data = scores.map((score) => ({
    name: DOMAIN_SHORT_LABELS[score.domain],
    percentage: score.percentage,
    label: score.label,
    weight: Math.round(DOMAIN_WEIGHTS[score.domain] * 100),
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 24, right: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={130}
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              color: 'var(--text)',
            }}
            formatter={(value, _name, item) => {
              const payload = item?.payload as { label?: string; weight?: number } | undefined;
              return [
                `${String(value)}% · ${payload?.label ?? ''} · weight ${payload?.weight ?? 0}%`,
                'Score',
              ];
            }}
          />
          <Bar dataKey="percentage" radius={[0, 8, 8, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={entry.percentage >= 70 ? 'var(--success)' : 'var(--warning)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
