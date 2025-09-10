import React from 'react';
import { MapPin, AlertCircle } from 'lucide-react';

interface ZoneHeatmapProps {
  data: Array<{ zone: string; count: number; riskLevel: string }>;
  detailed?: boolean;
}

const ZoneHeatmap: React.FC<ZoneHeatmapProps> = ({ data, detailed = false }) => {
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Critical': return 'from-red-600 to-red-800';
      case 'High': return 'from-orange-500 to-red-600';
      case 'Medium': return 'from-yellow-500 to-orange-500';
      default: return 'from-green-500 to-teal-600';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Critical': return '🔴';
      case 'High': return '🟠';
      case 'Medium': return '🟡';
      default: return '🟢';
    }
  };

  if (detailed) {
    return (
      <div className="space-y-6">
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-6">Detailed Zone Risk Analysis</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((zone) => (
              <div key={zone.zone} className="bg-white/10 rounded-lg p-6 hover:bg-white/15 transition-all duration-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-orange-400" />
                    <span className="text-white font-bold">{zone.zone}</span>
                  </div>
                  <span className="text-2xl">{getRiskIcon(zone.riskLevel)}</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-blue-200">Violations:</span>
                    <span className="text-white font-bold">{zone.count.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Risk Level:</span>
                    <span className={`font-bold ${
                      zone.riskLevel === 'Critical' ? 'text-red-400' :
                      zone.riskLevel === 'High' ? 'text-orange-400' :
                      zone.riskLevel === 'Medium' ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {zone.riskLevel}
                    </span>
                  </div>
                </div>

                <div className="mt-4 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getRiskColor(zone.riskLevel)} animate-pulse`}
                    style={{ width: `${Math.min((zone.count / Math.max(...data.map(d => d.count))) * 100, 100)}%` }}
                  ></div>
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
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white flex items-center space-x-2">
          <MapPin className="h-6 w-6 text-orange-400" />
          <span>Zone Risk Heatmap</span>
        </h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-blue-200">Critical</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-blue-200">High</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-blue-200">Medium</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-blue-200">Low</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {data.slice(0, 8).map((zone) => (
          <div
            key={zone.zone}
            className={`p-4 rounded-lg bg-gradient-to-r ${getRiskColor(zone.riskLevel)} hover:scale-105 transition-transform duration-200 cursor-pointer group relative overflow-hidden`}
          >
            <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-white">{zone.zone}</span>
                <AlertCircle className="h-4 w-4 text-white/80" />
              </div>
              <div className="text-white/90 text-sm">{zone.count} violations</div>
              <div className="text-xs text-white/70 mt-1">{zone.riskLevel} Risk</div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
              <div
                className="h-full bg-white animate-pulse"
                style={{ width: `${Math.min((zone.count / Math.max(...data.map(d => d.count))) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <div className="bg-white/10 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-white mb-1">
            {data.filter(z => z.riskLevel === 'Critical' || z.riskLevel === 'High').length}
          </div>
          <div className="text-blue-200 text-sm">High-Risk Zones</div>
        </div>
      </div>
    </div>
  );
};

export default ZoneHeatmap;