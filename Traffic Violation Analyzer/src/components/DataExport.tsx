import React, { useState } from 'react';
import { Download, FileText, BarChart3, Database, Calendar } from 'lucide-react';
import { ViolationAnalysis } from '../utils/dataAnalysis';

interface DataExportProps {
  analysis: ViolationAnalysis;
}

const DataExport: React.FC<DataExportProps> = ({ analysis }) => {
  const [exportFormat, setExportFormat] = useState<'csv' | 'json' | 'pdf'>('csv');
  const [reportType, setReportType] = useState<'summary' | 'detailed' | 'custom'>('summary');

  const generateReport = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    
    if (exportFormat === 'json') {
      const reportData = {
        generatedAt: new Date().toISOString(),
        summary: {
          totalViolations: analysis.totalViolations,
          topViolationType: analysis.topViolations[0]?.type,
          highestRiskZone: analysis.highRiskZones[0]?.zone,
          peakHour: analysis.peakHours[0]?.time
        },
        detailedAnalysis: reportType === 'detailed' ? analysis : null
      };
      
      const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `traffic-violations-report-${timestamp}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } else if (exportFormat === 'csv') {
      let csvContent = '';
      
      if (reportType === 'summary') {
        csvContent = `Violation Type,Count,Percentage\n${
          analysis.violationsByType.map(v => `${v.type},${v.count},${v.percentage}%`).join('\n')
        }\n\nZone,Count,Risk Level\n${
          analysis.violationsByZone.map(z => `${z.zone},${z.count},${z.riskLevel}`).join('\n')
        }`;
      } else {
        csvContent = `Zone,Violation Type,Time,Count,Risk Level\n${
          analysis.violationsByZone.map(zone => 
            analysis.violationsByType.map(type => 
              `${zone.zone},${type.type},Multiple,${Math.floor(type.count * (zone.count / analysis.totalViolations))},${zone.riskLevel}`
            ).join('\n')
          ).join('\n')
        }`;
      }
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `traffic-violations-report-${timestamp}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const generateInsightReport = () => {
    const insights = `
TRAFFIC VIOLATION ANALYSIS REPORT
Generated on: ${new Date().toLocaleDateString()}

EXECUTIVE SUMMARY
================
Total Violations Analyzed: ${analysis.totalViolations.toLocaleString()}
Analysis Period: Full Dataset
Report Type: Comprehensive Analysis

KEY FINDINGS
============
1. Most Common Violation: ${analysis.topViolations[0]?.type} (${analysis.topViolations[0]?.count} cases)
2. Highest Risk Zone: ${analysis.highRiskZones[0]?.zone} (Risk Score: ${analysis.highRiskZones[0]?.riskScore}%)
3. Peak Violation Time: ${analysis.peakHours[0]?.time} (${analysis.peakHours[0]?.count} violations)

TOP 5 VIOLATION TYPES
====================
${analysis.topViolations.map((v, i) => `${i+1}. ${v.type}: ${v.count} cases`).join('\n')}

HIGH-RISK ZONES
===============
${analysis.highRiskZones.map((z, i) => `${i+1}. ${z.zone}: ${z.count} violations (${z.riskScore}% risk score)`).join('\n')}

SEVERITY ANALYSIS
================
${analysis.violationsBySeverity.map(s => `${s.severity}: ${s.count} cases`).join('\n')}

RECOMMENDATIONS
==============
1. Deploy additional patrol units in ${analysis.highRiskZones[0]?.zone}
2. Implement targeted enforcement for ${analysis.topViolations[0]?.type}
3. Increase monitoring during peak hours (${analysis.peakHours[0]?.time})
4. Consider infrastructure improvements in high-risk zones
5. Launch public awareness campaigns for common violations

TECHNICAL NOTES
==============
- Data processed using advanced analytics algorithms
- Risk scores calculated based on violation frequency and severity
- Peak times identified through temporal analysis
- Zone risk assessment includes geographical and temporal factors
    `.trim();
    
    const blob = new Blob([insights], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `traffic-insights-report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Report Configuration */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <FileText className="h-6 w-6 text-blue-400" />
          <span>Generate Reports</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-blue-200 text-sm mb-3">Export Format</label>
            <div className="space-y-2">
              {[
                { value: 'csv', label: 'CSV Spreadsheet', icon: Database },
                { value: 'json', label: 'JSON Data', icon: BarChart3 },
                { value: 'pdf', label: 'PDF Report', icon: FileText }
              ].map(format => {
                const Icon = format.icon;
                return (
                  <label key={format.value} className="flex items-center space-x-3 p-3 bg-white/10 rounded-lg cursor-pointer hover:bg-white/15 transition-colors">
                    <input
                      type="radio"
                      name="exportFormat"
                      value={format.value}
                      checked={exportFormat === format.value}
                      onChange={(e) => setExportFormat(e.target.value as any)}
                      className="text-blue-500"
                    />
                    <Icon className="h-5 w-5 text-blue-400" />
                    <span className="text-white">{format.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
          
          <div>
            <label className="block text-blue-200 text-sm mb-3">Report Type</label>
            <div className="space-y-2">
              {[
                { value: 'summary', label: 'Executive Summary', desc: 'Key metrics and insights' },
                { value: 'detailed', label: 'Detailed Analysis', desc: 'Complete dataset analysis' },
                { value: 'custom', label: 'Custom Report', desc: 'Configurable sections' }
              ].map(type => (
                <label key={type.value} className="flex items-center space-x-3 p-3 bg-white/10 rounded-lg cursor-pointer hover:bg-white/15 transition-colors">
                  <input
                    type="radio"
                    name="reportType"
                    value={type.value}
                    checked={reportType === type.value}
                    onChange={(e) => setReportType(e.target.value as any)}
                    className="text-blue-500"
                  />
                  <div>
                    <div className="text-white font-medium">{type.label}</div>
                    <div className="text-blue-200 text-sm">{type.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={generateReport}
            className="flex-1 bg-gradient-to-r from-blue-500 to-teal-600 hover:from-blue-600 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <Download className="h-5 w-5" />
            <span>Download Report</span>
          </button>
          
          <button
            onClick={generateInsightReport}
            className="flex-1 bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <FileText className="h-5 w-5" />
            <span>Generate Insights</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-4">Report Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-blue-200">Total Records:</span>
              <span className="text-white font-bold">{analysis.totalViolations.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Violation Types:</span>
              <span className="text-white font-bold">{analysis.violationsByType.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Risk Zones:</span>
              <span className="text-white font-bold">{analysis.violationsByZone.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Time Periods:</span>
              <span className="text-white font-bold">{analysis.violationsByTime.length}</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-4">Key Insights</h3>
          <div className="space-y-3 text-sm">
            <div className="p-2 bg-red-500/20 border border-red-500/30 rounded-lg">
              <div className="text-red-300 font-medium">Critical Finding</div>
              <div className="text-white">{analysis.highRiskZones[0]?.zone} shows highest risk</div>
            </div>
            <div className="p-2 bg-orange-500/20 border border-orange-500/30 rounded-lg">
              <div className="text-orange-300 font-medium">Peak Period</div>
              <div className="text-white">{analysis.peakHours[0]?.time} has most violations</div>
            </div>
            <div className="p-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <div className="text-blue-300 font-medium">Common Violation</div>
              <div className="text-white">{analysis.topViolations[0]?.type} most frequent</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-4">Export Options</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-blue-200">
              <Calendar className="h-4 w-4" />
              <span className="text-sm">Generated: {new Date().toLocaleDateString()}</span>
            </div>
            <div className="text-sm text-blue-200">
              Selected Format: <span className="text-white font-medium">{exportFormat.toUpperCase()}</span>
            </div>
            <div className="text-sm text-blue-200">
              Report Type: <span className="text-white font-medium capitalize">{reportType}</span>
            </div>
            <div className="text-xs text-blue-300 mt-4">
              Reports include comprehensive analysis, recommendations, and actionable insights for traffic enforcement planning.
            </div>
          </div>
        </div>
      </div>

      {/* Sample Data Preview */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
        <h3 className="text-lg font-bold text-white mb-4">Data Preview</h3>
        <div className="bg-black/30 rounded-lg p-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-blue-200 border-b border-white/10">
                <th className="text-left p-2">Zone</th>
                <th className="text-left p-2">Violation Type</th>
                <th className="text-left p-2">Count</th>
                <th className="text-left p-2">Risk Level</th>
                <th className="text-left p-2">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {analysis.violationsByZone.slice(0, 5).map((zone, index) => (
                <tr key={zone.zone} className="text-white border-b border-white/5">
                  <td className="p-2">{zone.zone}</td>
                  <td className="p-2">{analysis.violationsByType[index]?.type || 'Multiple'}</td>
                  <td className="p-2">{zone.count}</td>
                  <td className="p-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      zone.riskLevel === 'Critical' ? 'bg-red-500/20 text-red-300' :
                      zone.riskLevel === 'High' ? 'bg-orange-500/20 text-orange-300' :
                      zone.riskLevel === 'Medium' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-green-500/20 text-green-300'
                    }`}>
                      {zone.riskLevel}
                    </span>
                  </td>
                  <td className="p-2">{Math.round((zone.count / analysis.totalViolations) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataExport;