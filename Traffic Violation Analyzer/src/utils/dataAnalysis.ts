import { ViolationRecord } from '../data/sampleData';

export interface ViolationAnalysis {
  totalViolations: number;
  violationsByType: Array<{ type: string; count: number; percentage: number }>;
  violationsByZone: Array<{ zone: string; count: number; riskLevel: string }>;
  violationsByTime: Array<{ hour: string; count: number }>;
  violationsBySeverity: Array<{ severity: string; count: number; color: string }>;
  topViolations: Array<{ type: string; count: number }>;
  highRiskZones: Array<{ zone: string; count: number; riskScore: number }>;
  peakHours: Array<{ time: string; count: number }>;
  dailyTrends: Array<{ day: string; count: number }>;
  monthlyTrends: Array<{ month: string; count: number }>;
}

export class TrafficDataAnalyzer {
  private data: ViolationRecord[];

  constructor(data: ViolationRecord[]) {
    this.data = data;
  }

  public analyzeData(): ViolationAnalysis {
    return {
      totalViolations: this.data.length,
      violationsByType: this.getViolationsByType(),
      violationsByZone: this.getViolationsByZone(),
      violationsByTime: this.getViolationsByTime(),
      violationsBySeverity: this.getViolationsBySeverity(),
      topViolations: this.getTopViolations(5),
      highRiskZones: this.getHighRiskZones(5),
      peakHours: this.getPeakHours(5),
      dailyTrends: this.getDailyTrends(),
      monthlyTrends: this.getMonthlyTrends()
    };
  }

  private getViolationsByType(): Array<{ type: string; count: number; percentage: number }> {
    const typeCount = this.data.reduce((acc, record) => {
      acc[record.type] = (acc[record.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const total = this.data.length;
    return Object.entries(typeCount)
      .map(([type, count]) => ({
        type,
        count,
        percentage: Math.round((count / total) * 100 * 10) / 10
      }))
      .sort((a, b) => b.count - a.count);
  }

  private getViolationsByZone(): Array<{ zone: string; count: number; riskLevel: string }> {
    const zoneCount = this.data.reduce((acc, record) => {
      acc[record.zone] = (acc[record.zone] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const counts = Object.values(zoneCount);
    const maxCount = Math.max(...counts);
    const minCount = Math.min(...counts);
    const range = maxCount - minCount;

    return Object.entries(zoneCount)
      .map(([zone, count]) => {
        let riskLevel = 'Low';
        const normalizedScore = (count - minCount) / range;
        
        if (normalizedScore > 0.7) riskLevel = 'Critical';
        else if (normalizedScore > 0.5) riskLevel = 'High';
        else if (normalizedScore > 0.3) riskLevel = 'Medium';

        return { zone, count, riskLevel };
      })
      .sort((a, b) => b.count - a.count);
  }

  private getViolationsByTime(): Array<{ hour: string; count: number }> {
    const timeCount = this.data.reduce((acc, record) => {
      const hour = record.time.split(':')[0] + ':00';
      acc[hour] = (acc[hour] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(timeCount)
      .map(([hour, count]) => ({ hour, count }))
      .sort((a, b) => a.hour.localeCompare(b.hour));
  }

  private getViolationsBySeverity(): Array<{ severity: string; count: number; color: string }> {
    const severityCount = this.data.reduce((acc, record) => {
      acc[record.severity] = (acc[record.severity] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const severityColors = {
      Low: '#10B981',
      Medium: '#F59E0B',
      High: '#F97316',
      Critical: '#EF4444'
    };

    return Object.entries(severityCount)
      .map(([severity, count]) => ({
        severity,
        count,
        color: severityColors[severity as keyof typeof severityColors]
      }))
      .sort((a, b) => {
        const order = ['Low', 'Medium', 'High', 'Critical'];
        return order.indexOf(a.severity) - order.indexOf(b.severity);
      });
  }

  private getTopViolations(limit: number): Array<{ type: string; count: number }> {
    return this.getViolationsByType()
      .slice(0, limit)
      .map(({ type, count }) => ({ type, count }));
  }

  private getHighRiskZones(limit: number): Array<{ zone: string; count: number; riskScore: number }> {
    const zoneData = this.getViolationsByZone();
    const maxCount = Math.max(...zoneData.map(z => z.count));
    
    return zoneData
      .slice(0, limit)
      .map(({ zone, count }) => ({
        zone,
        count,
        riskScore: Math.round((count / maxCount) * 100)
      }));
  }

  private getPeakHours(limit: number): Array<{ time: string; count: number }> {
    return this.getViolationsByTime()
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  private getDailyTrends(): Array<{ day: string; count: number }> {
    const dayCount = this.data.reduce((acc, record) => {
      const date = new Date(record.date);
      const day = date.toLocaleDateString('en-US', { weekday: 'long' });
      acc[day] = (acc[day] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const dayOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return dayOrder.map(day => ({
      day,
      count: dayCount[day] || 0
    }));
  }

  private getMonthlyTrends(): Array<{ month: string; count: number }> {
    const monthCount = this.data.reduce((acc, record) => {
      const date = new Date(record.date);
      const month = date.toLocaleDateString('en-US', { month: 'short' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const monthOrder = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return monthOrder.map(month => ({
      month,
      count: monthCount[month] || 0
    }));
  }

  // Machine Learning-like predictions
  public predictRiskScore(zone: string, time: string, violationType: string): number {
    const zoneData = this.data.filter(r => r.zone === zone);
    const timeData = this.data.filter(r => r.time === time);
    const typeData = this.data.filter(r => r.type === violationType);
    
    const zoneRisk = (zoneData.length / this.data.length) * 40;
    const timeRisk = (timeData.length / this.data.length) * 35;
    const typeRisk = (typeData.length / this.data.length) * 25;
    
    return Math.min(Math.round((zoneRisk + timeRisk + typeRisk) * 100) / 100, 100);
  }

  public getSeasonalPatterns(): Array<{ season: string; avgViolations: number; trend: string }> {
    const seasons = {
      Winter: [12, 1, 2],
      Spring: [3, 4, 5],
      Summer: [6, 7, 8],
      Fall: [9, 10, 11]
    };

    return Object.entries(seasons).map(([season, months]) => {
      const seasonData = this.data.filter(record => {
        const month = new Date(record.date).getMonth() + 1;
        return months.includes(month);
      });
      
      const avgViolations = Math.round(seasonData.length / months.length);
      const trend = avgViolations > this.data.length / 12 ? 'Increasing' : 'Stable';
      
      return { season, avgViolations, trend };
    });
  }
}