interface PerformanceChartProps {
  data: number[];
  height?: number;
  className?: string;
}

export default function PerformanceChart({ 
  data, 
  height = 80, 
  className = "" 
}: PerformanceChartProps) {
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((value - minValue) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className={`relative ${className}`} style={{ height }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0"
      >
        {/* Background grid lines */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path 
              d="M 20 0 L 0 0 0 20" 
              fill="none" 
              stroke="rgba(0,0,0,0.1)" 
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Area under the curve */}
        <path
          d={`M 0,100 L ${points} L 100,100 Z`}
          fill="rgba(139, 69, 19, 0.2)"
          stroke="none"
        />
        
        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke="rgb(139, 69, 19)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        
        {/* Data points */}
        {data.map((value, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = 100 - ((value - minValue) / range) * 100;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="1.5"
              fill="rgb(139, 69, 19)"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      
      {/* X-axis labels */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-pathfinder-muted">
        <span>week1</span>
        <span>week2</span>
        <span>week3</span>
        <span>week4</span>
      </div>
      
      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-pathfinder-muted">
        <span>90</span>
        <span>80</span>
        <span>70</span>
        <span>60</span>
        <span>50</span>
        <span>40</span>
        <span>30</span>
      </div>
    </div>
  );
}
