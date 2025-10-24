export default function LineChart({ data }) {
  const maxValue = Math.max(...data.map(d => Math.max(d.lastWeek, d.last6Days)));
  const width = 200;
  const height = 120;
  
  // Generate path for last week line
  const lastWeekPath = data.map((item, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - (item.lastWeek / maxValue) * height;
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');
  
  // Generate path for last 6 days line
  const last6DaysPath = data.map((item, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - (item.last6Days / maxValue) * height;
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');
  
  return (
    <div className="h-32">
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
          <line
            key={index}
            x1="0"
            y1={height * ratio}
            x2={width}
            y2={height * ratio}
            stroke="#F3F4F6"
            strokeWidth="1"
          />
        ))}
        
        {/* Last Week Line */}
        <path
          d={lastWeekPath}
          fill="none"
          stroke="#9CA3AF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Last 6 Days Line */}
        <path
          d={last6DaysPath}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Data points for last week */}
        {data.map((item, index) => {
          const x = (index / (data.length - 1)) * width;
          const y = height - (item.lastWeek / maxValue) * height;
          return (
            <circle
              key={`lastWeek-${index}`}
              cx={x}
              cy={y}
              r="3"
              fill="#9CA3AF"
            />
          );
        })}
        
        {/* Data points for last 6 days */}
        {data.map((item, index) => {
          const x = (index / (data.length - 1)) * width;
          const y = height - (item.last6Days / maxValue) * height;
          return (
            <circle
              key={`last6Days-${index}`}
              cx={x}
              cy={y}
              r="3"
              fill="#2563EB"
            />
          );
        })}
      </svg>
    </div>
  );
}
