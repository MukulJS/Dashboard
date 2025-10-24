export default function DonutChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.orders, 0);
  let cumulativePercentage = 0;

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        {data.map((item, index) => {
          const percentage = (item.orders / total) * 100;
          const circumference = 2 * Math.PI * 40; // radius = 40
          const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
          const strokeDashoffset = -((cumulativePercentage / 100) * circumference);
          
          cumulativePercentage += percentage;
          
          const colors = {
            'Morning': '#93C5FD', // blue-300
            'Afternoon': '#2563EB', // blue-600
            'Evening': '#60A5FA' // blue-400
          };
          
          return (
            <circle
              key={index}
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke={colors[item.period]}
              strokeWidth="8"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300"
            />
          );
        })}
      </svg>
      
      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">{total}</div>
          <div className="text-xs text-gray-500">Orders</div>
        </div>
      </div>
    </div>
  );
}
