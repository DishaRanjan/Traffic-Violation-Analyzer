import React, { useState, useEffect } from 'react';
import { BarChart3, MapPin, Clock, AlertTriangle, TrendingUp, FileText, Download, Filter } from 'lucide-react';
import { generateRealisticData } from '../data/sampleData';
import { TrafficDataAnalyzer, ViolationAnalysis } from '../utils/dataAnalysis';
import StatCard from './StatCard';
import ViolationChart from './ViolationChart';
import ZoneHeatmap from './ZoneHeatmap';
import TimeAnalysis from './TimeAnalysis';
import RiskAnalysis from './RiskAnalysis';
import DataExport from './DataExport';
import PredictiveModel from './PredictiveModel';

const Dashboard: React.FC = () => {
  const [analysis, setAnalysis] = useState<ViolationAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [dataSize, setDataSize] = useState(2000);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      
      // Simulate data loading with progress
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const data = generateRealisticData(dataSize);
      const analyzer = new TrafficDataAnalyzer(data);
      const analysisResult = analyzer.analyzeData();
      
      setAnalysis(analysisResult);
      setLoading(false);
    };

    loadData();
  }, [dataSize]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'zones', name: 'Risk Zones', icon: MapPin },
    { id: 'time', name: 'Time Analysis', icon: Clock },
    { id: 'predictions', name: 'Predictions', icon: TrendingUp },
    { id: 'reports', name: 'Reports', icon: FileText }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-transparent border-t-orange-500 rounded-full animate-spin animation-delay-150"></div>
          </div>
          <div className="mt-8 space-y-2">
            <h2 className="text-2xl font-bold text-white">Loading Traffic Data</h2>
            <p className="text-blue-200">Analyzing {dataSize.toLocaleString()} violation records...</p>
            <div className="w-64 h-2 bg-slate-700 rounded-full mx-auto overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-orange-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-500 to-orange-500 p-3 rounded-xl shadow-lg">
                <AlertTriangle className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Traffic Violation Analyzer</h1>
                <p className="text-blue-200">Advanced Analytics & Risk Assessment Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/10 rounded-lg p-2">
                <Filter className="h-5 w-5 text-blue-300" />
                <select 
                  value={dataSize} 
                  onChange={(e) => setDataSize(Number(e.target.value))}
                  className="bg-transparent text-white border-none outline-none"
                >
                  <option value={1000} className="bg-slate-800">1K Records</option>
                  <option value={2000} className="bg-slate-800">2K Records</option>
                  <option value={5000} className="bg-slate-800">5K Records</option>
                  <option value={10000} className="bg-slate-800">10K Records</option>
                </select>
              </div>
              <button className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-4 border-b-2 transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-400'
                      : 'border-transparent text-blue-200 hover:text-white hover:border-blue-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Violations"
                value={analysis.totalViolations.toLocaleString()}
                change="+12.5%"
                positive={false}
                icon={AlertTriangle}
                color="from-red-500 to-pink-600"
              />
              <StatCard
                title="High Risk Zones"
                value={analysis.highRiskZones.length.toString()}
                change="+3 zones"
                positive={false}
                icon={MapPin}
                color="from-orange-500 to-red-600"
              />
              <StatCard
                title="Peak Hour Violations"
                value={analysis.peakHours[0]?.count.toLocaleString() || '0'}
                change={`at ${analysis.peakHours[0]?.time || 'N/A'}`}
                positive={false}
                icon={Clock}
                color="from-blue-500 to-teal-600"
              />
              <StatCard
                title="Most Common"
                value={analysis.topViolations[0]?.type || 'N/A'}
                change={`${analysis.topViolations[0]?.count || 0} cases`}
                positive={false}
                icon={BarChart3}
                color="from-purple-500 to-blue-600"
              />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ViolationChart data={analysis.violationsByType} />
              <ZoneHeatmap data={analysis.violationsByZone} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <TimeAnalysis 
                hourlyData={analysis.violationsByTime}
                dailyData={analysis.dailyTrends}
              />
              <RiskAnalysis data={analysis.violationsBySeverity} />
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-6">Top Risk Zones</h3>
                <div className="space-y-4">
                  {analysis.highRiskZones.slice(0, 5).map((zone, index) => (
                    <div key={zone.zone} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                          index === 0 ? 'bg-red-500' : index === 1 ? 'bg-orange-500' : index === 2 ? 'bg-yellow-500' : 'bg-blue-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <div className="text-white font-medium">{zone.zone}</div>
                          <div className="text-blue-200 text-sm">{zone.count} violations</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-orange-400 font-bold">{zone.riskScore}%</div>
                        <div className="text-blue-200 text-sm">risk score</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'zones' && <ZoneHeatmap data={analysis.violationsByZone} detailed />}
        {activeTab === 'time' && <TimeAnalysis hourlyData={analysis.violationsByTime} dailyData={analysis.dailyTrends} detailed />}
        {activeTab === 'predictions' && <PredictiveModel analysis={analysis} />}
        {activeTab === 'reports' && <DataExport analysis={analysis} />}
      </div>
    </div>
  );
};

export default Dashboard;