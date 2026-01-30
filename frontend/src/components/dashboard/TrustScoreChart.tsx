/**
 * Trust Score Chart Component
 * 
 * Displays trust score trends over time using a simple line chart.
 * Uses a lightweight SVG-based chart for performance.
 */

"use client";

// Mock data for the chart
const data = [
  { date: "Mon", score: 82 },
  { date: "Tue", score: 85 },
  { date: "Wed", score: 83 },
  { date: "Thu", score: 88 },
  { date: "Fri", score: 86 },
  { date: "Sat", score: 89 },
  { date: "Sun", score: 87 },
];

export function TrustScoreChart() {
  const maxScore = 100;
  const minScore = 0;
  const chartHeight = 200;
  const chartWidth = 100; // percentage

  // Calculate SVG path for the line
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = ((maxScore - d.score) / (maxScore - minScore)) * chartHeight;
    return `${x},${y}`;
  });

  const linePath = `M ${points.join(" L ")}`;

  // Area path (filled area under the line)
  const areaPath = `M 0,${chartHeight} L ${points.join(" L ")} L 100,${chartHeight} Z`;

  return (
    <div className="space-y-4">
      {/* Chart */}
      <div className="relative h-52">
        <svg
          viewBox={`0 0 100 ${chartHeight}`}
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((percent) => (
            <line
              key={percent}
              x1="0"
              y1={(percent / 100) * chartHeight}
              x2="100"
              y2={(percent / 100) * chartHeight}
              stroke="#e5e7eb"
              strokeWidth="0.5"
            />
          ))}

          {/* Area fill */}
          <path
            d={areaPath}
            fill="url(#gradient)"
            opacity="0.2"
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#0E947A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Data points */}
          {data.map((d, i) => {
            const x = (i / (data.length - 1)) * 100;
            const y = ((maxScore - d.score) / (maxScore - minScore)) * chartHeight;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill="white"
                stroke="#0E947A"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}

          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0E947A" />
              <stop offset="100%" stopColor="#0E947A" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Y-axis labels */}
        <div className="absolute top-0 left-0 h-full flex flex-col justify-between text-xs text-gray-400 -ml-8">
          <span>100</span>
          <span>75</span>
          <span>50</span>
          <span>25</span>
          <span>0</span>
        </div>
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between text-xs text-gray-500 px-1">
        {data.map((d) => (
          <span key={d.date}>{d.date}</span>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full" />
          <span className="text-gray-600">Average Trust Score</span>
        </div>
      </div>
    </div>
  );
}
