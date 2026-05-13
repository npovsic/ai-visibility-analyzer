"use client";

import { useMemo } from "react";
import {
  Pie,
  PieChart,
  PieSectorShapeProps,
  ResponsiveContainer,
  Sector,
  Tooltip,
} from "recharts";

const VISIBLE_COLOR = "#22d3ee";
const REMAINDER_COLOR = "#27272a";

type ResultChartData = {
  brandName: string;
  count: number;
};

export default function ResultChart({ data }: { data: ResultChartData[] }) {
  const chartData = useMemo(() => {
    return data.map(({ brandName, count }) => ({
      name: brandName,
      value: count,
    }));
  }, [data]);

  // Temporary colors for the chart.
  const COLORS = [
    "#22d3ee",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#84cc16",
    "#f472b6",
    "#fbbf24",
    "#a855f7",
    "#e2e8f0",
    "#cbd5e1",
    "#94a3b8",
  ];

  const getColor = (index: number) => {
    return COLORS[index % COLORS.length];
  };

  const CustomPieShape = (props: PieSectorShapeProps) => {
    return <Sector {...props} fill={getColor(props.index)} />;
  };

  return (
    <div className="flex gap-8">
      <div className="relative h-48 w-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="70%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              stroke="none"
              cornerRadius="50%"
              paddingAngle={5}
              isAnimationActive={true}
              shape={CustomPieShape}
            ></Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <ul>
        {data.map(({ brandName, count }, index) => (
          <li
            key={brandName}
            className="flex items-center gap-2 text-sm text-white mb-2"
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: getColor(index) }}
            ></div>
            <span className="font-bold">{brandName}</span> ({count}x)
          </li>
        ))}
      </ul>
    </div>
  );
}
