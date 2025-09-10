import React from 'react';
import { Shield, AlertTriangle } from 'lucide-react';

interface RiskAnalysisProps {
  data: Array<{ severity: string; count: number; color: string }>;
}

const RiskAnalysis: React.FC<RiskAnalysisProps> = ({ data }) => {
  const totalCount = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
        <Shield className="h-6 w-6 text-purple-400" />
        <span>Risk Severity Analysis</span>
      </h3>

      <div className="space-y-4 mb-6">
        {data.map((item) => {
          const percentage = Math.round((item.count / totalCount) * 100);
          return (
            <div key={item.severity} className="group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-white font-medium group-hover:text-purple-300 transition-colors">
                    {item.severity}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-blue-200">{item.count.toLocaleString()}</span>
                  <span className="text-purple-400 font-bold">{percentage}%</span>
                </div>
              </div>
              <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-1000 ease-out group-hover:brightness-110"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: item.color
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Risk Summary */}
      <div className="bg-white/10 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-3">
          <AlertTriangle className="h-5 w-5 text-orange-400" />
          <h4 className="text-lg font-bold text-white">Risk Summary</h4>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">
              {data.find(d => d.severity === 'Critical')?.count || 0}
            </div>
            <div className="text-blue-200 text-sm">Critical Cases</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">
              {Math.round(((data.find(d => d.severity === 'Critical')?.count || 0) + 
                          (data.find(d => d.severity === 'High')?.count || 0)) / totalCount * 100)}%
            </div>
            <div className="text-blue-200 text-sm">High Risk</div>
          </div>
        </div>
      </div>

      {/* Donut Chart Visualization */}
      <div className="mt-6 flex justify-center">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            {data.map((item, index) => {
              const percentage = (item.count / totalCount) * 100;
              const strokeDasharray = `${percentage} ${100 - percentage}`;
              const rotation = data.slice(0, index).reduce((sum, prev) => sum + (prev.count / totalCount) * 100, 0);
              
              return (
                <circle
                  key={item.severity}
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke={item.color}
                  strokeWidth="2"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={-rotation}
                  className="transition-all duration-1000 ease-out"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-white font-bold">{totalCount.toLocaleString()}</div>
              <div className="text-blue-200 text-xs">Total</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskAnalysis;