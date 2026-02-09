import React from 'react';
import { Briefcase, TrendingUp, Target, UserCheck, ArrowUpRight, Zap } from 'lucide-react';

const WorkPanel: React.FC = () => {
    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-300">
             <div className="grid grid-cols-3 gap-6">
                 {/* Career Optimization */}
                 <div className="col-span-2 glass-panel p-6">
                     <h2 className="text-sm font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                         <Target className="text-neonCyan" size={16}/> Career Optimization Engine
                     </h2>
                     <div className="space-y-8">
                         <div className="flex justify-between items-center border-b border-white/5 pb-6">
                             <div>
                                 <div className="text-[10px] text-secondary uppercase tracking-wider mb-1">Current Role Value</div>
                                 <div className="text-2xl font-mono font-bold text-white">$240k/yr</div>
                             </div>
                             <div>
                                 <div className="text-[10px] text-secondary uppercase tracking-wider mb-1">Market Cap (Potential)</div>
                                 <div className="text-2xl font-mono font-bold text-neonGreen flex items-center gap-1">
                                    $320k/yr <ArrowUpRight size={18} />
                                 </div>
                             </div>
                             <div>
                                 <div className="text-[10px] text-secondary uppercase tracking-wider mb-1">Skill Gap</div>
                                 <div className="text-2xl font-mono font-bold text-neonRed">12%</div>
                             </div>
                         </div>
                         
                         <div className="grid grid-cols-2 gap-4">
                             <div className="bg-surface p-5 rounded-xl border border-white/5 relative overflow-hidden hover:border-neonPurple/30 transition-all group">
                                 <div className="absolute top-0 right-0 w-24 h-24 bg-neonPurple/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-neonPurple/20 transition-all"></div>
                                 <h3 className="text-xs font-bold text-neonPurple mb-4 flex items-center gap-2 uppercase tracking-wide"><Zap size={14}/> Leverage Points</h3>
                                 <ul className="text-xs text-secondary space-y-3 list-disc pl-4 marker:text-neonPurple">
                                     <li>Cross-functional leadership (Engineering + Finance)</li>
                                     <li>AI Implementation Strategy (High Demand)</li>
                                     <li>System Architecture Governance</li>
                                 </ul>
                             </div>
                             <div className="bg-surface p-5 rounded-xl border border-white/5 relative overflow-hidden hover:border-neonOrange/30 transition-all group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-neonOrange/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-neonOrange/20 transition-all"></div>
                                 <h3 className="text-xs font-bold text-neonOrange mb-4 flex items-center gap-2 uppercase tracking-wide"><TrendingUp size={14}/> Critical Weaknesses</h3>
                                 <ul className="text-xs text-secondary space-y-3 list-disc pl-4 marker:text-neonOrange">
                                     <li>Public Speaking / Conference Presence</li>
                                     <li>Network depth in VC sector</li>
                                     <li>Sales Engineering Exposure</li>
                                 </ul>
                             </div>
                         </div>
                     </div>
                 </div>

                 {/* KPI */}
                 <div className="col-span-1 glass-panel p-6">
                     <h2 className="text-sm font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                         <Briefcase className="text-neonGreen" size={16}/> Performance KPIs
                     </h2>
                     <div className="space-y-6">
                         <div>
                             <div className="flex justify-between text-xs mb-2 font-medium"><span>Project Delivery</span> <span className="text-neonGreen">98%</span></div>
                             <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden"><div className="w-[98%] bg-neonGreen h-full rounded-full shadow-[0_0_10px_rgba(48,209,88,0.5)]"></div></div>
                         </div>
                         <div>
                             <div className="flex justify-between text-xs mb-2 font-medium"><span>Team Velocity</span> <span className="text-neonCyan">1.2x</span></div>
                             <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden"><div className="w-[80%] bg-neonCyan h-full rounded-full shadow-[0_0_10px_rgba(41,151,255,0.5)]"></div></div>
                         </div>
                         <div>
                             <div className="flex justify-between text-xs mb-2 font-medium"><span>Strategic Impact</span> <span className="text-neonOrange">Medium</span></div>
                             <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden"><div className="w-[60%] bg-neonOrange h-full rounded-full shadow-[0_0_10px_rgba(255,159,10,0.5)]"></div></div>
                         </div>
                         <div className="pt-6 border-t border-white/10 mt-2">
                            <div className="flex items-center gap-2 text-[10px] text-secondary bg-white/5 p-2 rounded justify-center">
                                <UserCheck size={14} className="text-neonPurple" />
                                <span>Quarterly Review in <span className="text-white font-bold">12 days</span></span>
                            </div>
                         </div>
                     </div>
                 </div>
             </div>

             {/* Job Recommendations */}
             <div className="glass-panel p-6">
                 <h2 className="text-sm font-bold text-white mb-4 uppercase tracking-widest flex items-center gap-2">
                     <UserCheck className="text-neonPurple" size={16}/> High-Value Opportunities (Market Scraper)
                 </h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     {[1,2,3].map(i => (
                         <div key={i} className="p-5 bg-surface border border-white/5 hover:border-neonPurple hover:bg-neonPurple/5 transition-all cursor-pointer group rounded-xl relative">
                             <div className="flex justify-between items-start mb-3">
                                 <div className="text-sm font-bold text-white">CTO / VP Engineering</div>
                                 <div className="px-2 py-0.5 bg-neonPurple/10 text-neonPurple text-[10px] rounded border border-neonPurple/20 font-bold">95% Match</div>
                             </div>
                             <div className="text-xs text-secondary mb-4">Stealth AI Startup • Series B • San Francisco (Remote)</div>
                             <div className="flex justify-between items-center text-[10px] font-mono border-t border-white/5 pt-3">
                                 <span className="text-neonGreen font-bold">$250k - $400k + Equity</span>
                                 <span className="opacity-0 group-hover:opacity-100 text-neonPurple transition-opacity font-bold flex items-center gap-1">APPLY <ArrowUpRight size={10}/></span>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
        </div>
    );
};

export default WorkPanel;