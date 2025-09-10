import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, positive, icon: Icon, color }) => {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 group">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-gradient-to-r ${color} shadow-lg group-hover:scale-110 transition-transform duration-200`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className={`text-sm font-medium px-2 py-1 rounded-full ${
          positive ? 'text-green-400 bg-green-500/20' : 'text-orange-400 bg-orange-500/20'
        }`}>
          {change}
        </div>
      </div>
      <div>
        <div className="text-2xl font-bold text-white mb-1 group-hover:text-orange-300 transition-colors">
          {value}
        </div>
        <div className="text-blue-200 text-sm font-medium">{title}</div>
      </div>
      <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${color} animate-pulse`} style={{ width: '70%' }}></div>
      </div>
    </div>
  );
};

export default StatCard;