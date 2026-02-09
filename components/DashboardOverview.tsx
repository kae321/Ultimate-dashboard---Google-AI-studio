import React from 'react';
import { MOCK_METRICS, HABIT_RADAR_DATA } from '../constants';
import { AlertTriangle, TrendingDown, Clock, XOctagon, Activity } from 'lucide-react';
import { Metric } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const MetricCard: React.FC<{ metric: Metric }> = ({ metric }) => {
  const isCritical = metric.status === 'critical';
  const isWarning = metric.status === 'warning';
  
  return (
    <div className={`p-4 glass-panel flex flex-col justify-between h-32 relative overflow-hidden group hover:bg-white/5 transition-all`}>
      <div className={`absolute top-0 left-0 w-full h-1 ${isCritical ? 'bg-neonRed' : isWarning ? 'bg-neonOrange' : 'bg-neonCyan'}`}></div>
      <div className="flex justify-between items-start z-10">
        <span className="text-[10px] font-mono text-secondary uppercase tracking-widest">{metric.label}</span>
        {isCritical && <AlertTriangle size={14} className="text-neonRed animate-pulse" />}
      </div>
      <div className="flex items-end gap-2 z-10">
        <span className={`text-3xl font-mono font-bold ${isCritical ? 'text-neonRed neon-red-text' : 'text-primary'}`}>
          {metric.value}
        </span>
        <span className="text-xs text-secondary mb-1">{metric.unit}</span>
      </div>
      <div className={`text-[10px] font-mono flex items-center gap-1 z-10 ${metric.delta?.startsWith('-') ? 'text-neonRed' : 'text-neonGreen'}`}>
        <TrendingDown size={12} />
        {metric.delta} vs Target
      </div>
    </div>
  );
};

const DashboardOverview: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Section 1: Critical KPIs */}
      <section>
        <h2 className="text-xs font-bold text-secondary mb-4 flex items-center gap-2 uppercase tracking-[0.2em]">
          <XOctagon size={14} className="text-neonRed" />
          Critical Deviations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_METRICS.map(m => <MetricCard key={m.id} metric={m as Metric} />)}
        </div>
      </section>

      {/* Section 2: Radar & Time */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="col-span-2 space-y-8">
            <div className="grid grid-cols-2 gap-8">
                 {/* Missed Commitments */}
                <div className="col-span-2 lg:col-span-1">
                    <h2 className="text-xs font-bold text-secondary mb-4 flex items-center gap-2 uppercase tracking-[0.2em]">
                        <Clock size={14} className="text-neonOrange" />
                        Unresolved Failures
                    </h2>
                    <div className="glass-panel">
                        {[1, 2, 3].map((i) => (
                        <div key={i} className="p-4 border-b border-white/5 last:border-0 flex items-center justify-between group hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-4">
                            <div className="w-0.5 h-8 bg-neonRed shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                            <div>
                                <div className="text-sm font-medium text-primary group-hover:text-white transition-colors">Submit Q3 Financial Review</div>
                                <div className="text-[10px] font-mono text-neonRed">OVERDUE BY 48 HOURS</div>
                            </div>
                            </div>
                            <button className="text-[10px] border border-neonRed/30 text-neonRed px-3 py-1 hover:bg-neonRed hover:text-white transition-all opacity-0 group-hover:opacity-100 uppercase tracking-wider">
                                Acknowledge
                            </button>
                        </div>
                        ))}
                    </div>
                </div>

                {/* Trajectory */}
                <div className="col-span-2 lg:col-span-1">
                    <h2 className="text-xs font-bold text-secondary mb-4 uppercase tracking-[0.2em]">Trajectory</h2>
                    <div className="glass-panel p-6 flex flex-col gap-6 h-full justify-center">
                        <div>
                            <div className="text-[10px] font-mono text-secondary mb-1">HOURLY VALUE</div>
                            <div className="text-2xl font-mono text-white neon-text">$450.00 <span className="text-xs text-neonRed">-12%</span></div>
                        </div>
                        <div>
                            <div className="text-[10px] font-mono text-secondary mb-1">TASK VELOCITY</div>
                            <div className="text-2xl font-mono text-white">0.8 <span className="text-xs text-neonOrange">Stagnant</span></div>
                        </div>
                        <div className="pt-4 border-t border-white/10">
                            <div className="text-[10px] font-mono text-neonCyan mb-2 flex items-center gap-2">
                                <Activity size={12} /> SYSTEM MESSAGE
                            </div>
                            <p className="text-xs text-secondary leading-relaxed font-mono opacity-80">
                                Output below baseline. Discretionary blocks compressed. Recover by 14:00.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Habit Radar */}
        <section className="glass-panel p-4 flex flex-col items-center justify-center min-h-[300px]">
          <h2 className="text-xs font-bold text-secondary mb-4 w-full text-left uppercase tracking-[0.2em]">Life Balance Matrix</h2>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={HABIT_RADAR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
              <Radar
                name="Performance"
                dataKey="A"
                stroke="#06b6d4"
                strokeWidth={2}
                fill="#06b6d4"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </section>
      </div>
    </div>
  );
};

export default DashboardOverview;