import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const HABITS = [
    { id: 1, name: '05:00 WAKE', status: 'missed', streak: 0 },
    { id: 2, name: 'COLD EXPOSURE', status: 'done', streak: 14 },
    { id: 3, name: 'DEEP WORK 4H', status: 'pending', streak: 42 },
    { id: 4, name: 'NO SUGAR', status: 'done', streak: 8 },
    { id: 5, name: 'JOURNAL', status: 'pending', streak: 12 },
    { id: 6, name: 'READING 30M', status: 'pending', streak: 5 },
];

const SUNBURST_DATA = [
    { name: 'Health', value: 400, color: '#22c55e' },
    { name: 'Wealth', value: 300, color: '#06b6d4' },
    { name: 'Wisdom', value: 300, color: '#d946ef' },
    { name: 'Social', value: 200, color: '#f97316' },
];

const HabitTracker: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
        {/* Habit Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {HABITS.map(habit => {
                const isMissed = habit.status === 'missed';
                const isDone = habit.status === 'done';
                
                return (
                    <div 
                        key={habit.id} 
                        className={`aspect-square glass-panel flex flex-col items-center justify-center p-4 transition-all
                            ${isMissed 
                                ? 'border-neonRed/50 bg-neonRed/5 text-neonRed shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                                : isDone 
                                    ? 'border-neonGreen/50 text-neonGreen bg-neonGreen/5 shadow-[0_0_15px_rgba(34,197,94,0.1)]'
                                    : 'border-white/10 text-secondary hover:bg-white/5'
                            }
                        `}
                    >
                        <div className="text-3xl font-mono font-bold mb-2 neon-text">{habit.streak}</div>
                        <div className="text-[10px] font-mono text-center tracking-wider">{habit.name}</div>
                        {isMissed && <div className="mt-2 text-[10px] bg-neonRed text-white px-2 py-0.5 rounded-sm">FAILURE</div>}
                    </div>
                );
            })}
        </div>

        {/* Sunburst & Network Area */}
        <div className="grid grid-cols-2 gap-8 h-80">
            <div className="glass-panel p-4 flex flex-col items-center justify-center relative">
                 <h3 className="absolute top-4 left-4 text-xs font-mono text-secondary uppercase">Project & Habit Allocation (Sunburst)</h3>
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={SUNBURST_DATA}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {SUNBURST_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        {/* Inner Ring (Simulation of Sunburst levels) */}
                         <Pie
                            data={SUNBURST_DATA}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={55}
                            paddingAngle={5}
                            dataKey="value"
                            opacity={0.5}
                        >
                            {SUNBURST_DATA.map((entry, index) => (
                                <Cell key={`cell-inner-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{backgroundColor:'#000', borderColor:'#333'}} />
                    </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="text-xl font-bold text-white opacity-20">ALLOC</div>
                 </div>
            </div>

            <div className="glass-panel p-4 flex flex-col">
                <h3 className="text-xs font-mono text-secondary uppercase mb-4">Habit Interdependency Graph</h3>
                <div className="flex-1 bg-black/20 rounded border border-white/5 relative overflow-hidden">
                     {/* Network Visual Mockup */}
                     <svg className="w-full h-full p-4" viewBox="0 0 400 200">
                        <line x1="50" y1="100" x2="150" y2="50" stroke="#52525b" strokeWidth="1" />
                        <line x1="50" y1="100" x2="150" y2="150" stroke="#52525b" strokeWidth="1" />
                        <line x1="150" y1="50" x2="250" y2="100" stroke="#52525b" strokeWidth="1" />
                        <line x1="150" y1="150" x2="250" y2="100" stroke="#52525b" strokeWidth="1" />
                        <line x1="250" y1="100" x2="350" y2="100" stroke="#52525b" strokeWidth="1" />

                        <circle cx="50" cy="100" r="10" fill="#22c55e" />
                        <text x="50" y="125" fill="#a1a1aa" fontSize="8" textAnchor="middle">SLEEP</text>

                        <circle cx="150" cy="50" r="15" fill="#06b6d4" />
                        <text x="150" y="30" fill="#a1a1aa" fontSize="8" textAnchor="middle">ENERGY</text>

                        <circle cx="150" cy="150" r="15" fill="#d946ef" />
                        <text x="150" y="180" fill="#a1a1aa" fontSize="8" textAnchor="middle">MOOD</text>

                        <circle cx="250" cy="100" r="20" fill="#f97316" />
                        <text x="250" y="135" fill="#a1a1aa" fontSize="8" textAnchor="middle">DEEP WORK</text>

                        <circle cx="350" cy="100" r="10" fill="#ef4444" />
                        <text x="350" y="125" fill="#a1a1aa" fontSize="8" textAnchor="middle">$$$</text>
                     </svg>
                </div>
            </div>
        </div>
    </div>
  );
};

export default HabitTracker;