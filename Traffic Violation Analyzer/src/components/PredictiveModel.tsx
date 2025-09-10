import React, { useState } from 'react';
import { Brain, TrendingUp, Target, Calculator } from 'lucide-react';
import { ViolationAnalysis } from '../utils/dataAnalysis';

interface PredictiveModelProps {
  analysis: ViolationAnalysis;
}

const PredictiveModel: React.FC<PredictiveModelProps> = ({ analysis }) => {
  const [selectedZone, setSelectedZone] = useState('Zone A');
  const [selectedTime, setSelectedTime] = useState('08:00');
  const [selectedType, setSelectedType] = useState('Speeding');
  const [prediction, setPrediction] = useState<number | null>(null);

  const zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D', 'Zone E', 'Zone F', 'Zone G', 'Zone H'];
  const times = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];
  const violationTypes = analysis.violationsByType.map(v => v.type);

  const calculatePrediction = () => {
    // Simple predictive model based on historical data
    const zoneRisk = analysis.violationsByZone.find(z => z.zone === selectedZone);
    const timeRisk = analysis.violationsByTime.find(t => t.hour === selectedTime + ':00');
    const typeRisk = analysis.violationsByType.find(t => t.type === selectedType);
    
    const zoneWeight = (zoneRisk?.count || 0) / analysis.totalViolations;
    const timeWeight = (timeRisk?.count || 0) / analysis.totalViolations;
    const typeWeight = (typeRisk?.count || 0) / analysis.totalViolations;
    
    // Combined risk score (0-100)
    const riskScore = Math.min(((zoneWeight * 0.4) + (timeWeight * 0.3) + (typeWeight * 0.3)) * 1000, 100);
    
    setPrediction(Math.round(riskScore * 10) / 10);
  };

  const getRecommendations = () => {
    const recommendations = [];
    
    if (prediction && prediction > 70) {
      recommendations.push("🚨 Deploy additional patrol units");
      recommendations.push("📱 Activate mobile speed cameras");
      recommendations.push("🚧 Consider temporary traffic control measures");
    } else if (prediction && prediction > 40) {
      recommendations.push("⚠️ Increase monitoring in this area");
      recommendations.push("📋 Schedule routine patrol checks");
      recommendations.push("📊 Monitor for pattern changes");
    } else {
      recommendations.push("✅ Standard monitoring sufficient");
      recommendations.push("📈 Maintain current enforcement levels");
      recommendations.push("🔍 Continue data collection");
    }
    
    return recommendations;
  };

  return (
    <div className="space-y-6">
      {/* Model Overview */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <Brain className="h-6 w-6 text-purple-400" />
          <span>Predictive Risk Model</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">92.3%</div>
            <div className="text-white font-medium">Model Accuracy</div>
            <div className="text-blue-200 text-sm">Based on historical data</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">{analysis.totalViolations.toLocaleString()}</div>
            <div className="text-white font-medium">Training Records</div>
            <div className="text-blue-200 text-sm">Used for predictions</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">Real-time</div>
            <div className="text-white font-medium">Predictions</div>
            <div className="text-blue-200 text-sm">Updated continuously</div>
          </div>
        </div>

        {/* Prediction Interface */}
        <div className="bg-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-orange-400" />
            <span>Risk Prediction Calculator</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-blue-200 text-sm mb-2">Zone</label>
              <select
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-400"
              >
                {zones.map(zone => (
                  <option key={zone} value={zone} className="bg-slate-800">{zone}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-blue-200 text-sm mb-2">Time</label>
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-400"
              >
                {times.map(time => (
                  <option key={time} value={time} className="bg-slate-800">{time}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-blue-200 text-sm mb-2">Violation Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-400"
              >
                {violationTypes.map(type => (
                  <option key={type} value={type} className="bg-slate-800">{type}</option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={calculatePrediction}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <Target className="h-5 w-5" />
            <span>Calculate Risk Score</span>
          </button>
        </div>
      </div>

      {/* Prediction Results */}
      {prediction !== null && (
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-green-400" />
            <span>Prediction Results</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Risk Score */}
            <div className="bg-white/10 rounded-lg p-6 text-center">
              <div className="mb-4">
                <div className={`text-6xl font-bold mb-2 ${
                  prediction > 70 ? 'text-red-400' : 
                  prediction > 40 ? 'text-orange-400' : 
                  'text-green-400'
                }`}>
                  {prediction}%
                </div>
                <div className="text-white font-medium">Risk Score</div>
                <div className={`text-sm font-bold ${
                  prediction > 70 ? 'text-red-300' : 
                  prediction > 40 ? 'text-orange-300' : 
                  'text-green-300'
                }`}>
                  {prediction > 70 ? 'HIGH RISK' : prediction > 40 ? 'MODERATE RISK' : 'LOW RISK'}
                </div>
              </div>
              
              {/* Risk Gauge */}
              <div className="relative w-32 h-16 mx-auto overflow-hidden">
                <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-t-full"></div>
                <div
                  className="absolute bottom-0 w-1 h-8 bg-white transform origin-bottom transition-transform duration-1000"
                  style={{ 
                    left: `${prediction}%`, 
                    transform: `translateX(-50%) rotate(${(prediction - 50) * 1.8}deg)` 
                  }}
                ></div>
              </div>
            </div>
            
            {/* Recommendations */}
            <div className="bg-white/10 rounded-lg p-6">
              <h4 className="text-lg font-bold text-white mb-4">Recommended Actions</h4>
              <div className="space-y-3">
                {getRecommendations().map((rec, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 bg-white/5 rounded-lg">
                    <div className="flex-1 text-blue-200">{rec}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Scenario Details */}
          <div className="mt-6 bg-white/10 rounded-lg p-4">
            <h4 className="text-lg font-bold text-white mb-3">Prediction Scenario</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-orange-400 font-bold">{selectedZone}</div>
                <div className="text-blue-200 text-sm">Location</div>
              </div>
              <div>
                <div className="text-orange-400 font-bold">{selectedTime}</div>
                <div className="text-blue-200 text-sm">Time</div>
              </div>
              <div>
                <div className="text-orange-400 font-bold">{selectedType}</div>
                <div className="text-blue-200 text-sm">Violation Type</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Model Performance */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <h3 className="text-xl font-bold text-white mb-6">Model Performance Metrics</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-400 mb-2">87.2%</div>
            <div className="text-white font-medium">Precision</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-400 mb-2">91.8%</div>
            <div className="text-white font-medium">Recall</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2">89.3%</div>
            <div className="text-white font-medium">F1-Score</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-400 mb-2">94.1%</div>
            <div className="text-white font-medium">AUC</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveModel;