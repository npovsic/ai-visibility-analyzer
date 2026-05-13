"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const VISIBLE_COLOR = "#22d3ee";
const REMAINDER_COLOR = "#27272a";

export default function ResultChart() {
  const score = 50;

  const clamped = Math.max(0, Math.min(100, score));

  const data = [
    { name: "Visible", value: clamped },
    { name: "Not visible", value: 100 - clamped },
  ];

  return (
    <div className="relative h-48 w-48">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="70%"
            outerRadius="100%"
            startAngle={90}
            endAngle={-270}
            stroke="none"
            isAnimationActive={false}
          >
            <Cell fill={VISIBLE_COLOR} />
            <Cell fill={REMAINDER_COLOR} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white">{clamped}%</span>

        <span className="text-xs uppercase tracking-wide text-zinc-400">
          Visibility
        </span>
      </div>
    </div>
  );
}
