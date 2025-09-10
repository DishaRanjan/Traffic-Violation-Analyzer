import React from 'react';

interface ViolationChartProps {
  data: Array<{ type: string; count: number; percentage: number }>;
}

const ViolationChart: React.FC<ViolationChartProps> = ({ data }) => {
  const maxCount = Math.max(...data.map(d => d.count));
  const colors = [
    'from-red-500 to-pink-600',
    'from-orange-500 to-red-500',
    'from-yellow-500 to-orange-500',
    'from-blue-500 to-purple-600',
    'from-green-500 to-teal-600',
    'from-purple-500 to-blue-600',
    'from-pink-500 to-rose-600',
    'from-teal-500 to-cyan-600'
  ];

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Violation Types Distribution</h3>
        <div className="text-blue-200 text-sm">Total: {data.reduce((sum, d) => sum + d.count, 0).toLocaleString()}</div>
      </div>
      
      <div className="space-y-4">
        {data.slice(0, 8).map((item, index) => (
          <div key={item.type} className="group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium group-hover:text-orange-300 transition-colors">
                {item.type}
              </span>
              <div className="flex items-center space-x-3">
                <span className="text-blue-200 text-sm">{item.count.toLocaleString()}</span>
                <span className="text-orange-400 font-bold">{item.percentage}%</span>
              </div>
            </div>
            <div className="relative h-4 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${colors[index]} transition-all duration-1000 ease-out transform hover:scale-105`}
                style={{ width: `${(item.count / maxCount) * 100}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-white">{data[0]?.type || 'N/A'}</div>
            <div className="text-blue-200 text-sm">Most Common</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-400">{data[0]?.percentage || 0}%</div>
            <div className="text-blue-200 text-sm">of Total</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViolationChart;