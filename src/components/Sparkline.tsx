interface SparklineProps {
  data: number[];
  positive?: boolean;
  width?: number;
  height?: number;
  showEndDot?: boolean;
  id?: string;
}

export function Sparkline({
  data,
  positive = true,
  width = 86,
  height = 34,
  showEndDot = true,
  id = 'spark',
}: SparklineProps) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padX = 4;
  const padY = 5;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const points = data.map((val, idx) => {
    const x = padX + (idx / (data.length - 1)) * usableW;
    const y = padY + usableH - ((val - min) / range) * usableH;
    return { x, y };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;
  const strokeColor = positive ? '#16A34A' : '#DC2626';
  const last = points[points.length - 1];
  const gradientId = `grad-${id}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className="overflow-visible shrink-0"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path
        d={linePath}
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {showEndDot && (
        <circle
          cx={last.x}
          cy={last.y}
          r="3.2"
          fill={strokeColor}
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
      )}
    </svg>
  );
}
