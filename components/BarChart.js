export default function BarChart({ data }) {
  const maxValue = Math.max(...data.map(d => Math.max(d.lastWeek, d.last6Days)));
  
  return (
    <div className="h-48 flex items-end justify-between space-x-1">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div className="w-full flex flex-col items-center space-y-1">
            {/* Last 6 Days Bar */}
            <div 
              className="w-full bg-blue-600 rounded-t"
              style={{ height: `${(item.last6Days / maxValue) * 120}px` }}
            ></div>
            {/* Last Week Bar */}
            <div 
              className="w-full bg-gray-300 rounded-t"
              style={{ height: `${(item.lastWeek / maxValue) * 120}px` }}
            ></div>
          </div>
          <span className="text-xs text-gray-500 mt-2">{item.day}</span>
        </div>
      ))}
    </div>
  );
}
