import React from 'react';
import { Clock, Calendar } from 'lucide-react';

interface TimeAnalysisProps {
  hourlyData: Array<{ hour: string; count: number }>;
  dailyData: Array<{ day: string; count: number }>;
  detailed?: boolean;
}

const TimeAnalysis: React.FC<TimeAnalysisProps> = ({ hourlyData, dailyData, detailed = false }) => {
  const maxHourlyCount = Math.max(...hourlyData.map(d => d.count));
  const maxDailyCount = Math.max(...dailyData.map(d => d.count));

  if (detailed) {
    return (
      <div className="space-y-6">
        {/* Hourly Analysis */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
            <Clock className="h-6 w-6 text-blue-400" />
            <span>Hourly Violation Patterns</span>
          </h2>
          
          <div className="grid grid-cols-6 gap-4 mb-6">
            {hourlyData.map((item) => (
              <div key={item.hour} className="text-center">
                <div className="bg-white/10 rounded-lg p-3 hover:bg-white/15 transition-colors">
                  <div className="text-white font-bold">{item.hour}</div>
                  <div className="h-16 flex items-end justify-center mt-2">
                    <div
                      className={`bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm transition-all duration-1000 ease-out w-4 ${
                        item.count > maxHourlyCount * 0.7 ? 'from-red-600 to-orange-400' :
                        item.count > maxHourlyCount * 0.4 ? 'from-orange-500 to-yellow-400' : ''
                      }`}
                      style={{ height: `${(item.count / maxHourlyCount) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-blue-200 text-sm mt-1">{item.count}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="text-lg font-bold text-white mb-3">Peak Hours Analysis</h4>
            <div className="grid grid-cols-3 gap-4">
              {hourlyData
                .sort((a, b) => b.count - a.count)
                .slice(0, 3)
                .map((item, index) => (
                  <div key={item.hour} className="text-center">
                    <div className={`text-xl font-bold ${
                      index === 0 ? 'text-red-400' : index === 1 ? 'text-orange-400' : 'text-yellow-400'
                    }`}>
                      {item.hour}
                    </div>
                    <div className="text-white">{item.count} violations</div>
                    <div className="text-blue-200 text-sm">#{index + 1} Peak Hour</div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Daily Analysis */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
            <Calendar className="h-6 w-6 text-green-400" />
            <span>Weekly Violation Distribution</span>
          </h2>

          <div className="space-y-4">
            {dailyData.map((item) => (
              <div key={item.day} className="group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium group-hover:text-green-300 transition-colors">
                    {item.day}
                  </span>
                  <span className="text-green-400 font-bold">{item.count.toLocaleString()}</span>
                </div>
                <div className="relative h-6 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-teal-600 transition-all duration-1000 ease-out group-hover:from-green-400 group-hover:to-teal-500"
                    style={{ width: `${(item.count / maxDailyCount) * 100}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
        <Clock className="h-6 w-6 text-blue-400" />
        <span>Time Patterns</span>
      </h3>

      <div className="space-y-6">
        {/* Peak Hours */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Peak Hours</h4>
          <div className="space-y-2">
            {hourlyData
              .sort((a, b) => b.count - a.count)
              .slice(0, 3)
              .map((item, index) => (
                <div key={item.hour} className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                      index === 0 ? 'bg-red-500' : index === 1 ? 'bg-orange-500' : 'bg-yellow-500'
                    }`}>
                      {index + 1}
                    </div>
                    <span className="text-white">{item.hour}</span>
                  </div>
                  <span className="text-blue-300 font-medium">{item.count}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Day Distribution */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Weekly Pattern</h4>
          <div className="grid grid-cols-7 gap-1">
            {dailyData.map((item) => (
              <div key={item.day} className="text-center">
                <div className="text-blue-200 text-xs mb-1">{item.day.slice(0, 3)}</div>
                <div
                  className={`h-12 bg-gradient-to-t rounded-sm transition-all duration-500 hover:scale-110 ${
                    item.count > maxDailyCount * 0.7 ? 'from-red-600 to-red-400' :
                    item.count > maxDailyCount * 0.4 ? 'from-orange-500 to-yellow-400' :
                    'from-green-500 to-teal-400'
                  }`}
                  style={{ opacity: (item.count / maxDailyCount) * 0.8 + 0.2 }}
                ></div>
                <div className="text-white text-xs mt-1">{item.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeAnalysis;