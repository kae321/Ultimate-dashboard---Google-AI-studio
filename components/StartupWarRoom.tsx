import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line, BarChart, Bar, ScatterChart, Scatter, ZAxis, Cell, PieChart as RechartsPieChart, Pie } from 'recharts';
import { Globe, TrendingUp, Shield, Layers, DollarSign, PieChart, Lock, Zap, ArrowRight, ArrowUpRight, Target, Users, Anchor, BrainCircuit, Bot, Scale, History, FileText, AlertTriangle, CheckCircle, XCircle, Terminal, Gavel, Cpu, Activity, Wallet } from 'lucide-react';

const StartupWarRoom: React.FC = () => {
    const [tab, setTab] = useState<'financials' | 'market' | 'capital' | 'council' | 'intel'>('financials');
    const [councilSubTab, setCouncilSubTab] = useState<'recommendations' | 'decisions' | 'roi'>('recommendations');
    const [intelSubTab, setIntelSubTab] = useState<'history' | 'governance' | 'override'>('history');
    const [dateRange, setDateRange] = useState('YTD');

    const COMPETITOR_DATA = [
        { name: 'Notion', x: 85, y: 60, z: 100, fill: '#fff' },
        { name: 'Excel', x: 90, y: 30, z: 120, fill: '#a1a1aa' },
        { name: 'Whoop', x: 40, y: 85, z: 60, fill: '#a1a1aa' },
        { name: 'Obsidian', x: 75, y: 50, z: 50, fill: '#a1a1aa' },
        { name: 'LifeOS', x: 92, y: 92, z: 80, fill: '#2997ff' }, // Us
    ];

    const renderFinancials = () => (
        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300 pb-12">
            {/* Header / Date Filter */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-2">
                        <DollarSign size={20} className="text-neonCyan"/> Master Financial Command
                    </h3>
                    <p className="text-xs text-secondary mt-1">Real-time consolidated view of Strategy, Capital, and Market positioning.</p>
                </div>
                <div className="flex bg-surfaceHighlight p-1 rounded-lg border border-white/10 h-8 items-center">
                    {['1M', '3M', '6M', 'YTD', 'ALL'].map(r => (
                        <button 
                            key={r}
                            onClick={() => setDateRange(r)}
                            className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all h-full flex items-center ${dateRange === r ? 'bg-white/10 text-white shadow-sm border border-white/10' : 'text-secondary hover:text-white'}`}
                        >
                            {r}
                        </button>
                    ))}
                </div>
            </div>

            {/* Row 1: Critical KPIs */}
            <div className="grid grid-cols-5 gap-4">
                {[
                    { label: 'MRR', val: '$83.2k', trend: '+12%', sub: 'Recurring', color: 'text-white' },
                    { label: 'ARR', val: '$1.0M', trend: '+14%', sub: 'Run Rate', color: 'text-neonCyan' },
                    { label: 'Gross Margin', val: '78%', trend: '+2%', sub: 'High Quality', color: 'text-neonGreen' },
                    { label: 'Neg. Work. Cap', val: '-$150k', trend: 'Optimal', sub: 'Float', color: 'text-neonPurple' },
                    { label: 'NDR', val: '124%', trend: 'Elite', sub: 'Retention', color: 'text-neonOrange' },
                ].map((m, i) => (
                    <div key={i} className="glass-card p-4 flex flex-col justify-between hover:bg-white/5 transition-colors border-t border-white/5 relative overflow-hidden group">
                        <div className={`absolute top-0 left-0 w-full h-0.5 opacity-50 ${m.color.replace('text-', 'bg-')}`}></div>
                        <div>
                            <div className="text-[10px] text-secondary uppercase tracking-widest mb-1">{m.label}</div>
                            <div className={`text-2xl font-mono font-bold tracking-tight ${m.color}`}>{m.val}</div>
                        </div>
                        <div className="flex justify-between items-end mt-2">
                            <div className="text-[10px] text-neonGreen font-bold bg-neonGreen/10 px-2 py-0.5 rounded border border-neonGreen/20">{m.trend}</div>
                            <div className="text-[10px] text-secondary opacity-60 font-mono">{m.sub}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Row 2: Unit Economics & TAM */}
            <div className="grid grid-cols-12 gap-6 h-80">
                {/* Unit Economics Chart */}
                <div className="col-span-8 glass-card p-5 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xs font-mono text-secondary uppercase flex items-center gap-2">
                            <TrendingUp size={14}/> Unit Economics 2.0: LTV Velocity
                        </h3>
                        <div className="flex gap-4 text-[10px]">
                            <span className="flex items-center gap-1.5 text-neonCyan"><div className="w-2 h-2 rounded-full bg-neonCyan"></div> LTV</span>
                            <span className="flex items-center gap-1.5 text-neonPurple"><div className="w-2 h-2 rounded-full bg-neonPurple"></div> CAC Payback</span>
                        </div>
                    </div>
                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[
                                {n:'Q1', ltv:100, cac: 40}, {n:'Q2', ltv:120, cac: 38}, {n:'Q3', ltv:150, cac: 35}, {n:'Q4', ltv:200, cac: 32}, {n:'Q5', ltv:280, cac: 30}
                            ]}>
                                <defs>
                                    <linearGradient id="colorLTV" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2997ff" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#2997ff" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="n" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} dy={10} />
                                <YAxis stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{backgroundColor:'#1c1c1e', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'8px', fontSize:'12px'}} />
                                <Area type="monotone" dataKey="ltv" stroke="#2997ff" strokeWidth={2} fillOpacity={1} fill="url(#colorLTV)" />
                                <Line type="monotone" dataKey="cac" stroke="#bf5af2" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* TAM Summary */}
                <div className="col-span-4 glass-card p-6 flex flex-col relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                        <Globe size={80} className="text-neonCyan" />
                     </div>
                     <h3 className="text-xs font-mono text-secondary uppercase mb-6 flex items-center gap-2 relative z-10">
                        <Globe size={14}/> Addressable Market
                     </h3>
                     
                     <div className="flex-1 flex flex-col justify-center gap-4 relative z-10">
                        <div className="p-3 rounded-xl bg-surface/50 border border-white/5 backdrop-blur-sm relative group hover:border-white/20 transition-all">
                             <div className="flex justify-between items-end mb-1">
                                <div className="text-[10px] text-secondary uppercase tracking-wider">TAM (Global)</div>
                                <div className="text-xl font-mono font-bold text-white">$124.5B</div>
                             </div>
                             <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden"><div className="w-full h-full bg-white/20"></div></div>
                        </div>
                        <div className="p-3 rounded-xl bg-surface/50 border border-white/5 backdrop-blur-sm relative group hover:border-neonCyan/50 transition-all">
                             <div className="flex justify-between items-end mb-1">
                                <div className="text-[10px] text-secondary uppercase tracking-wider">SAM (Serviceable)</div>
                                <div className="text-xl font-mono font-bold text-neonCyan">$18.2B</div>
                             </div>
                             <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden"><div className="w-[15%] h-full bg-neonCyan shadow-[0_0_10px_#2997ff]"></div></div>
                        </div>
                        <div className="p-3 rounded-xl bg-surface/50 border border-white/5 backdrop-blur-sm relative group hover:border-neonGreen/50 transition-all">
                             <div className="flex justify-between items-end mb-1">
                                <div className="text-[10px] text-secondary uppercase tracking-wider">SOM (Target)</div>
                                <div className="text-xl font-mono font-bold text-neonGreen">$250M</div>
                             </div>
                             <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden"><div className="w-[2%] h-full bg-neonGreen shadow-[0_0_10px_#30d158]"></div></div>
                        </div>
                     </div>
                </div>
            </div>

            {/* Row 3: Strategy & Moat */}
            <div className="grid grid-cols-12 gap-6">
                {/* The Moat Kanban */}
                <div className="col-span-8 glass-card p-6">
                    <h3 className="text-xs font-mono text-secondary uppercase mb-4 flex items-center gap-2">
                        <Shield size={14} className="text-neonPurple"/> The Moat (Defensibility Matrix)
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-black/20 p-4 rounded-lg border border-neonCyan/20 relative group hover:bg-neonCyan/5 transition-colors">
                            <div className="absolute top-0 left-0 w-full h-0.5 bg-neonCyan"></div>
                            <h4 className="text-xs font-bold text-neonCyan mb-2 uppercase flex items-center gap-2"><Users size={12}/> Network Effects</h4>
                            <p className="text-[10px] text-secondary leading-snug mb-3">
                                User-generated templates create a flywheel. Value increases with n^2 users.
                            </p>
                            <div className="text-[9px] font-mono text-white bg-white/5 px-2 py-1 rounded inline-block border border-white/10">K-Factor: 1.4</div>
                        </div>
                        
                        <div className="bg-black/20 p-4 rounded-lg border border-neonPurple/20 relative group hover:bg-neonPurple/5 transition-colors">
                            <div className="absolute top-0 left-0 w-full h-0.5 bg-neonPurple"></div>
                            <h4 className="text-xs font-bold text-neonPurple mb-2 uppercase flex items-center gap-2"><Anchor size={12}/> Switching Costs</h4>
                            <p className="text-[10px] text-secondary leading-snug mb-3">
                                Deep API integration prevents churn. Migration requires 40+ hours of re-config.
                            </p>
                             <div className="text-[9px] font-mono text-white bg-white/5 px-2 py-1 rounded inline-block border border-white/10">Churn: &lt; 1.2%</div>
                        </div>
                        
                        <div className="bg-black/20 p-4 rounded-lg border border-neonGreen/20 relative group hover:bg-neonGreen/5 transition-colors">
                            <div className="absolute top-0 left-0 w-full h-0.5 bg-neonGreen"></div>
                            <h4 className="text-xs font-bold text-neonGreen mb-2 uppercase flex items-center gap-2"><BrainCircuit size={12}/> Data Gravity</h4>
                            <p className="text-[10px] text-secondary leading-snug mb-3">
                                4 years of user behavioral data powers the personalization engine. Un-copyable.
                            </p>
                             <div className="text-[9px] font-mono text-white bg-white/5 px-2 py-1 rounded inline-block border border-white/10">Petabytes: 1.2</div>
                        </div>
                    </div>
                </div>

                {/* Strategic Alignment */}
                <div className="col-span-4 glass-card p-6 flex flex-col">
                    <h3 className="text-xs font-mono text-secondary uppercase mb-4 flex items-center gap-2">
                        <Layers size={14} className="text-white"/> Strategic Alignment
                    </h3>
                    <table className="w-full text-[10px]">
                         <thead>
                             <tr className="text-secondary text-left border-b border-white/10">
                                 <th className="pb-2 font-normal">Cost Center</th>
                                 <th className="pb-2 text-right font-normal">Efficiency</th>
                             </tr>
                         </thead>
                         <tbody className="text-white">
                             <tr className="border-b border-white/5"><td className="py-3">Cloud Infrastructure</td><td className="text-right text-neonGreen py-3">-15% YoY</td></tr>
                             <tr className="border-b border-white/5"><td className="py-3">Vendor SaaS Stack</td><td className="text-right text-neonGreen py-3">-8% YoY</td></tr>
                             <tr className="border-b border-white/5"><td className="py-3">Talent Acquisition</td><td className="text-right text-neonOrange py-3">+4% YoY</td></tr>
                             <tr><td className="py-3">Office Operations</td><td className="text-right text-secondary py-3">Flat</td></tr>
                         </tbody>
                     </table>
                </div>
            </div>

            {/* Row 4: Outsider Capital Allocation */}
            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-8 glass-card p-6 relative overflow-hidden bg-gradient-to-br from-black to-[#0a0a0a]">
                     <div className="absolute -top-10 -right-10 w-48 h-48 bg-neonRed/10 rounded-full blur-3xl pointer-events-none"></div>
                     <div className="flex justify-between items-start mb-6 relative z-10">
                        <div>
                            <h3 className="text-xs font-mono text-secondary uppercase flex items-center gap-2">
                                <ArrowUpRight size={14} className="text-neonRed"/> Outsider Capital Strategy
                            </h3>
                            <p className="text-xs text-white font-bold mt-1">"Kill Zone" M&A & Stock Currency Protocol</p>
                        </div>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-neonCyan/10 border border-neonCyan/20 text-neonCyan text-[10px] font-bold rounded">ROE: 24%</span>
                            <span className="px-2 py-1 bg-neonPurple/10 border border-neonPurple/20 text-neonPurple text-[10px] font-bold rounded">ROIC: 18%</span>
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-6 relative z-10">
                        {/* Kill Zone Logic */}
                        <div className="bg-black/40 p-4 rounded-xl border border-white/10 hover:border-neonRed/50 transition-all">
                             <h4 className="text-[10px] font-bold text-neonRed uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Target size={12}/> "Kill Zone" Acquisition Tactic
                             </h4>
                             <div className="space-y-3">
                                <div className="flex justify-between text-[10px] text-secondary border-b border-white/5 pb-2">
                                    <span>Target Valuation</span>
                                    <span className="text-white font-mono">&lt; $50M</span>
                                </div>
                                <div className="flex justify-between text-[10px] text-secondary border-b border-white/5 pb-2">
                                    <span>Acquisition Currency</span>
                                    <span className="text-neonCyan font-mono font-bold">High P/E Stock</span>
                                </div>
                                <div className="bg-neonRed/10 p-2 rounded border border-neonRed/20 text-[10px] text-neonRed text-center font-mono mt-2">
                                    Arbitrage: 24x ARR (Us) vs 6x ARR (Them)
                                </div>
                             </div>
                        </div>

                        {/* Dry Powder */}
                        <div className="bg-black/40 p-4 rounded-xl border border-white/10 hover:border-white/20 transition-all">
                             <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Zap size={12} className="text-neonOrange"/> Dry Powder Allocation
                             </h4>
                             <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-[10px] mb-1">
                                        <span className="text-secondary">War Chest Available</span>
                                        <span className="text-white font-bold">$5.0M</span>
                                    </div>
                                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                        <div className="w-[100%] bg-neonOrange h-full rounded-full"></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[10px] mb-1">
                                        <span className="text-secondary">Deployed (Buybacks)</span>
                                        <span className="text-neonCyan font-bold">$1.2M</span>
                                    </div>
                                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                        <div className="w-[24%] bg-neonCyan h-full rounded-full"></div>
                                    </div>
                                </div>
                             </div>
                        </div>
                     </div>
                </div>

                {/* Internal Hedge Fund */}
                <div className="col-span-4 glass-card p-6 relative overflow-hidden flex flex-col border-t-4 border-t-neonGreen">
                    <h3 className="text-xs font-mono text-secondary uppercase mb-4">Internal Hedge Fund</h3>
                    <div className="flex-1 flex flex-col justify-end space-y-4">
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold text-white"><span>Corporate Bonds</span> <span>45%</span></div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden"><div className="w-[45%] bg-neonCyan h-full rounded-full shadow-[0_0_10px_rgba(41,151,255,0.5)]"></div></div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold text-white"><span>Gov Debt (T-Bills)</span> <span>30%</span></div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden"><div className="w-[30%] bg-neonGreen h-full rounded-full shadow-[0_0_10px_rgba(48,209,88,0.5)]"></div></div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold text-white"><span>High Yield Savings</span> <span>25%</span></div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden"><div className="w-[25%] bg-neonPurple h-full rounded-full shadow-[0_0_10px_rgba(191,90,242,0.5)]"></div></div>
                        </div>
                        <div className="mt-auto pt-4 border-t border-white/5">
                            <div className="text-[10px] text-secondary uppercase tracking-wider mb-1">Yield Generated (YTD)</div>
                            <div className="text-2xl font-mono font-bold text-neonGreen text-shadow-sm">+$124,500</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Row 5: Architecture & Risk */}
            <div className="grid grid-cols-3 gap-6">
                 {/* Tax Efficiency */}
                 <div className="glass-card p-5 border-l-2 border-neonGreen group hover:bg-white/5 transition-colors">
                     <h4 className="font-bold text-white mb-2 text-xs uppercase flex items-center gap-2">
                        <Globe size={14} className="text-neonGreen" /> Global IP Architecture
                     </h4>
                     <p className="text-[10px] text-secondary leading-relaxed mb-4">
                         Double Irish / Dutch Sandwich protocol active. IP routing via Singapore.
                     </p>
                     <div className="flex justify-between items-center text-[10px] font-mono bg-black/30 p-2 rounded border border-white/5">
                        <span className="text-secondary">Eff. Tax Rate</span>
                        <span className="text-neonGreen font-bold">12.5%</span>
                     </div>
                 </div>
                 
                 {/* Strategic Debt */}
                 <div className="glass-card p-5 border-l-2 border-neonPurple group hover:bg-white/5 transition-colors">
                     <h4 className="font-bold text-white mb-2 text-xs uppercase flex items-center gap-2">
                        <Lock size={14} className="text-neonPurple" /> Strategic Debt
                     </h4>
                     <p className="text-[10px] text-secondary leading-relaxed mb-4">
                         Issuing debt to avoid repatriation taxes and lower WACC. Interest deductible.
                     </p>
                     <div className="flex justify-between items-center text-[10px] font-mono bg-black/30 p-2 rounded border border-white/5">
                        <span className="text-secondary">Leverage</span>
                        <span className="text-white font-bold">1.2x EBITDA</span>
                     </div>
                 </div>
                 
                 {/* FX Hedging */}
                 <div className="glass-card p-5 border-l-2 border-neonOrange group hover:bg-white/5 transition-colors">
                     <h4 className="font-bold text-white mb-2 text-xs uppercase flex items-center gap-2">
                        <TrendingUp size={14} className="text-neonOrange" /> FX Hedging
                     </h4>
                     <p className="text-[10px] text-secondary leading-relaxed mb-4">
                         Programmatic forwards protecting margins from EUR/JPY volatility.
                     </p>
                     <div className="flex justify-between items-center text-[10px] font-mono bg-black/30 p-2 rounded border border-white/5">
                        <span className="text-secondary">Coverage</span>
                        <span className="text-neonOrange font-bold">85% Locked</span>
                     </div>
                 </div>
            </div>
        </div>
    );

    const renderCouncil = () => (
        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
            {/* Header / Sub-tabs */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-2">
                        <Bot size={20} className="text-neonPurple"/> Council of Artificial Intelligence
                    </h3>
                    <p className="text-xs text-secondary mt-1">Multi-agent consensus mechanism for high-stakes decision making.</p>
                </div>
                <div className="flex bg-surfaceHighlight p-1 rounded-lg border border-white/10 h-8 items-center">
                    <button 
                        onClick={() => setCouncilSubTab('recommendations')}
                        className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all h-full flex items-center gap-2 ${councilSubTab === 'recommendations' ? 'bg-white/10 text-neonCyan shadow-sm border border-white/10' : 'text-secondary hover:text-white'}`}
                    >
                        <BrainCircuit size={12}/> AI Recommendations
                    </button>
                    <button 
                        onClick={() => setCouncilSubTab('decisions')}
                        className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all h-full flex items-center gap-2 ${councilSubTab === 'decisions' ? 'bg-white/10 text-neonPurple shadow-sm border border-white/10' : 'text-secondary hover:text-white'}`}
                    >
                        <Gavel size={12}/> Strategic Decisions
                    </button>
                    <button 
                        onClick={() => setCouncilSubTab('roi')}
                        className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all h-full flex items-center gap-2 ${councilSubTab === 'roi' ? 'bg-white/10 text-neonGreen shadow-sm border border-white/10' : 'text-secondary hover:text-white'}`}
                    >
                        <TrendingUp size={12}/> ROI Optimization
                    </button>
                </div>
            </div>

            {/* Content Area */}
            {councilSubTab === 'recommendations' && (
                <div className="grid grid-cols-3 gap-6 animate-in fade-in duration-300">
                     {[
                         { agent: 'CFO_AGENT_V2', topic: 'Cloud Spend Optimization', impact: 'High', details: 'Switch to spot instances for non-prod workloads. Estimated saving: $4.2k/mo.', action: 'Execute Terraform', color: 'text-neonGreen', border: 'border-neonGreen' },
                         { agent: 'STRAT_AGENT_ALPHA', topic: 'Competitor M&A Signal', impact: 'Critical', details: 'Competitor B runway < 3 months. Initiate "Kill Zone" acqui-hire offer.', action: 'Draft LOI', color: 'text-neonRed', border: 'border-neonRed' },
                         { agent: 'ENG_LEAD_BOT', topic: 'Tech Debt Accrual', impact: 'Medium', details: 'Refactor Auth service before Q4 scale. Velocity risk +15%.', action: 'Schedule Sprint', color: 'text-neonCyan', border: 'border-neonCyan' }
                     ].map((rec, i) => (
                         <div key={i} className={`glass-card p-6 border-t-2 ${rec.border} relative group hover:bg-white/5 transition-all`}>
                             <div className="flex justify-between items-start mb-4">
                                 <div className="flex items-center gap-2">
                                     <div className={`w-8 h-8 rounded bg-black border border-white/10 flex items-center justify-center ${rec.color}`}>
                                         <Bot size={16} />
                                     </div>
                                     <div>
                                         <div className={`text-[10px] font-bold ${rec.color}`}>{rec.agent}</div>
                                         <div className="text-[9px] text-secondary">Confidence: 94%</div>
                                     </div>
                                 </div>
                                 <div className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] uppercase font-bold text-white">{rec.impact} Impact</div>
                             </div>
                             <h4 className="text-sm font-bold text-white mb-2">{rec.topic}</h4>
                             <p className="text-xs text-secondary mb-6 leading-relaxed min-h-[40px]">{rec.details}</p>
                             <button className={`w-full py-2 text-xs font-bold border border-white/10 rounded flex items-center justify-center gap-2 hover:bg-white/10 transition-colors ${rec.color}`}>
                                 <Terminal size={12} /> {rec.action}
                             </button>
                         </div>
                     ))}
                </div>
            )}

            {councilSubTab === 'decisions' && (
                <div className="glass-panel p-8 animate-in fade-in duration-300">
                    <h3 className="text-xs font-mono text-secondary uppercase mb-6 flex items-center gap-2">
                        <Scale size={14}/> Probability Matrix
                    </h3>
                    <div className="space-y-6">
                        <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-bold text-white">Pivot to Enterprise (B2B)</span>
                                <span className="text-neonPurple font-mono font-bold">65% Confidence</span>
                            </div>
                            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-2">
                                <div className="w-[65%] h-full bg-neonPurple shadow-[0_0_10px_rgba(191,90,242,0.5)]"></div>
                            </div>
                            <p className="text-[10px] text-secondary">Consensus: Market saturation in B2C indicates lower LTV. Enterprise offers stability but higher CAC.</p>
                        </div>
                        
                        <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-bold text-white">Acquire Competitor X</span>
                                <span className="text-neonGreen font-mono font-bold">78% Confidence</span>
                            </div>
                             <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-2">
                                <div className="w-[78%] h-full bg-neonGreen shadow-[0_0_10px_rgba(48,209,88,0.5)]"></div>
                            </div>
                            <p className="text-[10px] text-secondary">Consensus: Immediate accretive value. Tech stack compatible. Talent density high.</p>
                        </div>

                         <div className="bg-black/20 p-4 rounded-lg border border-white/5 opacity-60">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-bold text-white">Raise Series A (Now)</span>
                                <span className="text-neonRed font-mono font-bold">22% Confidence</span>
                            </div>
                             <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-2">
                                <div className="w-[22%] h-full bg-neonRed shadow-[0_0_10px_rgba(255,69,58,0.5)]"></div>
                            </div>
                            <p className="text-[10px] text-secondary">Consensus: Valuation multiples compressed. Wait for Q4 metrics improvement.</p>
                        </div>
                    </div>
                </div>
            )}

            {councilSubTab === 'roi' && (
                <div className="grid grid-cols-2 gap-6 animate-in fade-in duration-300">
                    <div className="glass-card p-6 flex flex-col justify-center items-center text-center">
                        <div className="w-16 h-16 rounded-full bg-neonGreen/10 flex items-center justify-center mb-4 border border-neonGreen/20">
                            <DollarSign size={24} className="text-neonGreen"/>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-1">+$144k / yr</h3>
                        <p className="text-xs text-secondary uppercase tracking-widest mb-6">Projected Savings</p>
                        <div className="w-full space-y-2">
                             <div className="flex justify-between text-xs p-2 bg-white/5 rounded border border-white/5">
                                 <span className="text-secondary">SaaS Optimization</span>
                                 <span className="text-white font-mono">$48k</span>
                             </div>
                             <div className="flex justify-between text-xs p-2 bg-white/5 rounded border border-white/5">
                                 <span className="text-secondary">Cloud Reserved Inst.</span>
                                 <span className="text-white font-mono">$52k</span>
                             </div>
                             <div className="flex justify-between text-xs p-2 bg-white/5 rounded border border-white/5">
                                 <span className="text-secondary">Vendor Consolidation</span>
                                 <span className="text-white font-mono">$44k</span>
                             </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 flex flex-col justify-center items-center text-center">
                        <div className="w-16 h-16 rounded-full bg-neonCyan/10 flex items-center justify-center mb-4 border border-neonCyan/20">
                            <TrendingUp size={24} className="text-neonCyan"/>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-1">+$320k / yr</h3>
                        <p className="text-xs text-secondary uppercase tracking-widest mb-6">Revenue Uplift</p>
                         <div className="w-full space-y-2">
                             <div className="flex justify-between text-xs p-2 bg-white/5 rounded border border-white/5">
                                 <span className="text-secondary">Pricing Model V2</span>
                                 <span className="text-white font-mono">$180k</span>
                             </div>
                             <div className="flex justify-between text-xs p-2 bg-white/5 rounded border border-white/5">
                                 <span className="text-secondary">Ad Spend Efficiency</span>
                                 <span className="text-white font-mono">$90k</span>
                             </div>
                             <div className="flex justify-between text-xs p-2 bg-white/5 rounded border border-white/5">
                                 <span className="text-secondary">Churn Reduction</span>
                                 <span className="text-white font-mono">$50k</span>
                             </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    const renderIntel = () => (
         <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
             {/* Header / Sub-tabs */}
             <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-2">
                        <FileText size={20} className="text-neonOrange"/> Intelligence Logs
                    </h3>
                    <p className="text-xs text-secondary mt-1">Immutable audit trails and governance records.</p>
                </div>
                <div className="flex bg-surfaceHighlight p-1 rounded-lg border border-white/10 h-8 items-center">
                    <button 
                        onClick={() => setIntelSubTab('history')}
                        className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all h-full flex items-center gap-2 ${intelSubTab === 'history' ? 'bg-white/10 text-neonOrange shadow-sm border border-white/10' : 'text-secondary hover:text-white'}`}
                    >
                        <History size={12}/> Decision History
                    </button>
                    <button 
                        onClick={() => setIntelSubTab('governance')}
                        className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all h-full flex items-center gap-2 ${intelSubTab === 'governance' ? 'bg-white/10 text-neonCyan shadow-sm border border-white/10' : 'text-secondary hover:text-white'}`}
                    >
                        <Shield size={12}/> Governance Records
                    </button>
                    <button 
                        onClick={() => setIntelSubTab('override')}
                        className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all h-full flex items-center gap-2 ${intelSubTab === 'override' ? 'bg-white/10 text-neonRed shadow-sm border border-white/10' : 'text-secondary hover:text-white'}`}
                    >
                        <XCircle size={12}/> Override Tracking
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="glass-panel p-0 overflow-hidden min-h-[400px]">
                {intelSubTab === 'history' && (
                    <table className="w-full text-left border-collapse animate-in fade-in duration-300">
                        <thead className="bg-white/5 text-[10px] uppercase text-secondary font-mono">
                            <tr>
                                <th className="p-4 border-b border-white/10">Date</th>
                                <th className="p-4 border-b border-white/10">Topic</th>
                                <th className="p-4 border-b border-white/10">Recommendation</th>
                                <th className="p-4 border-b border-white/10 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-xs font-mono">
                            <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="p-4 text-secondary">2023-10-01</td>
                                <td className="p-4 text-white font-bold">Q4 Hiring Budget</td>
                                <td className="p-4 text-secondary">Freeze Non-Eng Hires</td>
                                <td className="p-4 text-right"><span className="text-neonGreen bg-neonGreen/10 px-2 py-1 rounded border border-neonGreen/20">APPROVED</span></td>
                            </tr>
                            <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="p-4 text-secondary">2023-09-28</td>
                                <td className="p-4 text-white font-bold">Marketing Spend</td>
                                <td className="p-4 text-secondary">Increase by 20%</td>
                                <td className="p-4 text-right"><span className="text-neonRed bg-neonRed/10 px-2 py-1 rounded border border-neonRed/20">REJECTED</span></td>
                            </tr>
                            <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="p-4 text-secondary">2023-09-15</td>
                                <td className="p-4 text-white font-bold">AWS Reservation</td>
                                <td className="p-4 text-secondary">Purchase 3yr RIs</td>
                                <td className="p-4 text-right"><span className="text-neonGreen bg-neonGreen/10 px-2 py-1 rounded border border-neonGreen/20">APPROVED</span></td>
                            </tr>
                        </tbody>
                    </table>
                )}

                {intelSubTab === 'governance' && (
                    <div className="p-6 space-y-4 animate-in fade-in duration-300">
                        <div className="flex items-start gap-4 p-4 rounded bg-black/20 border border-white/5">
                            <CheckCircle size={20} className="text-neonGreen mt-0.5" />
                            <div>
                                <h4 className="text-sm font-bold text-white">GDPR Compliance Audit #442</h4>
                                <div className="text-[10px] text-secondary font-mono mt-1">Timestamp: 2023-10-02 09:00:00 UTC</div>
                                <p className="text-xs text-secondary mt-2">Automated scan of user data retention policies passed. No anomalies detected in EU region storage.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4 rounded bg-black/20 border border-white/5">
                            <CheckCircle size={20} className="text-neonGreen mt-0.5" />
                            <div>
                                <h4 className="text-sm font-bold text-white">SOC2 Type II Controls Check</h4>
                                <div className="text-[10px] text-secondary font-mono mt-1">Timestamp: 2023-10-01 14:30:00 UTC</div>
                                <p className="text-xs text-secondary mt-2">Access control lists verified against HR termination logs. 100% match.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4 rounded bg-black/20 border border-neonOrange/30">
                            <AlertTriangle size={20} className="text-neonOrange mt-0.5" />
                            <div>
                                <h4 className="text-sm font-bold text-white">API Rate Limit Warning</h4>
                                <div className="text-[10px] text-secondary font-mono mt-1">Timestamp: 2023-09-29 11:15:00 UTC</div>
                                <p className="text-xs text-secondary mt-2">OpenAI API usage reached 85% of monthly quota. Auto-scaling triggers reviewed.</p>
                            </div>
                        </div>
                    </div>
                )}

                {intelSubTab === 'override' && (
                    <div className="p-0 animate-in fade-in duration-300">
                         <div className="p-4 bg-neonRed/5 border-b border-neonRed/20 text-neonRed text-xs font-mono uppercase tracking-widest flex items-center gap-2">
                            <AlertTriangle size={14} /> Critical Override Log
                         </div>
                         <div className="p-4 space-y-4 font-mono text-xs">
                             <div className="border-l-2 border-neonRed pl-4 py-1">
                                 <div className="flex justify-between mb-1">
                                     <span className="text-white font-bold">DEPLOYMENT FORCE PUSH</span>
                                     <span className="text-secondary">2023-09-25</span>
                                 </div>
                                 <div className="text-neonRed mb-2">Warning Ignored: Test Coverage 82% (Threshold 90%)</div>
                                 <div className="text-secondary opacity-70">User Rationale: "Critical hotfix for payment gateway. Risk accepted."</div>
                             </div>
                             
                             <div className="border-l-2 border-neonRed pl-4 py-1">
                                 <div className="flex justify-between mb-1">
                                     <span className="text-white font-bold">BUDGET CEILING BREACH</span>
                                     <span className="text-secondary">2023-09-20</span>
                                 </div>
                                 <div className="text-neonRed mb-2">Warning Ignored: Marketing Spend > $15k</div>
                                 <div className="text-secondary opacity-70">User Rationale: "Aggressive campaign for Q4 launch. ROI positive projected."</div>
                             </div>
                         </div>
                    </div>
                )}
            </div>
         </div>
    );

    const renderMarket = () => (
         <div className="space-y-6 animate-in slide-in-from-right-8 duration-300 pb-12">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-2">
                        <Globe size={20} className="text-neonRed"/> Total Addressable Market
                    </h3>
                    <p className="text-xs text-secondary mt-1">Deep dive into market size, competition, and growth vectors.</p>
                </div>
                 <div className="flex bg-surfaceHighlight p-1 rounded-lg border border-white/10 h-8 items-center">
                    <span className="px-3 text-[10px] text-secondary font-mono">SOURCE: GARTNER / PITCHBOOK API</span>
                </div>
            </div>

            {/* TAM Visual & Trends */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Concentric Circle Visualization */}
                <div className="glass-card p-6 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px]">
                    <h4 className="absolute top-6 left-6 text-xs font-mono text-secondary uppercase z-10">Market Segmentation</h4>
                    
                    {/* Background Grid */}
                    <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle, #555 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>

                    <div className="relative flex items-center justify-center">
                         {/* TAM */}
                         <div className="w-64 h-64 rounded-full border border-dashed border-white/20 flex items-center justify-center animate-pulse-slow">
                            <div className="absolute -top-6 bg-black/50 px-2 py-1 rounded text-[10px] text-secondary border border-white/10">TAM $124.5B</div>
                         </div>
                         
                         {/* SAM */}
                         <div className="absolute w-44 h-44 rounded-full border border-neonCyan/30 bg-neonCyan/5 flex items-center justify-center shadow-[0_0_30px_rgba(41,151,255,0.1)]">
                            <div className="absolute -top-6 bg-black/50 px-2 py-1 rounded text-[10px] text-neonCyan border border-neonCyan/20 font-bold">SAM $18.2B</div>
                         </div>
                         
                         {/* SOM */}
                         <div className="absolute w-24 h-24 rounded-full bg-neonGreen/10 border border-neonGreen flex items-center justify-center shadow-[0_0_20px_rgba(48,209,88,0.4)] backdrop-blur-sm group hover:scale-110 transition-transform cursor-pointer">
                            <div className="text-center">
                                <div className="text-[9px] text-neonGreen font-bold tracking-widest">SOM</div>
                                <div className="text-sm font-bold text-white">$250M</div>
                            </div>
                         </div>
                    </div>
                    
                    <div className="absolute bottom-4 right-4 text-[9px] text-secondary max-w-[150px] text-right">
                        *Targeting Productivity + Health overlap sector (Bio-Productivity)
                    </div>
                </div>

                {/* Market Growth Chart */}
                <div className="glass-card p-6 flex flex-col">
                    <h4 className="text-xs font-mono text-secondary uppercase mb-6">Sector Growth Forecast (CAGR)</h4>
                     <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[
                                {year: '2023', val: 12}, {year: '2024', val: 15}, {year: '2025', val: 22}, {year: '2026', val: 35}, {year: '2027', val: 52}
                            ]}>
                                <defs>
                                    <linearGradient id="colorMkt" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ff453a" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#ff453a" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="year" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} dy={10} />
                                <YAxis stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} unit="B" />
                                <Tooltip 
                                    contentStyle={{backgroundColor:'#1c1c1e', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'8px'}}
                                    itemStyle={{color: '#ff453a'}}
                                />
                                <Area type="monotone" dataKey="val" stroke="#ff453a" strokeWidth={2} fillOpacity={1} fill="url(#colorMkt)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 flex justify-between items-center text-xs border-t border-white/5 pt-4">
                        <span className="text-secondary">Compound Annual Growth Rate (5yr)</span>
                        <span className="text-neonRed font-mono font-bold text-lg">18.5%</span>
                    </div>
                </div>
            </div>

            {/* Competitor Analysis */}
            <div className="glass-card p-6 h-80 flex flex-col">
                 <div className="flex justify-between mb-4">
                    <h4 className="text-xs font-mono text-secondary uppercase flex items-center gap-2">
                        <Target size={14} className="text-white"/> Competitive Landscape Matrix
                    </h4>
                    <div className="flex gap-4 text-[10px] text-secondary font-mono">
                        <span className="flex items-center gap-2"><div className="w-2 h-2 bg-white rounded-full"></div> Incumbents</span>
                        <span className="flex items-center gap-2"><div className="w-2 h-2 bg-neonCyan rounded-full shadow-[0_0_5px_#2997ff]"></div> LifeOS (Us)</span>
                    </div>
                 </div>
                 <div className="flex-1 w-full min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                            <XAxis type="number" dataKey="x" name="Innovation" unit="%" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} domain={[0, 100]} />
                            <YAxis type="number" dataKey="y" name="Market Share" unit="%" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} domain={[0, 100]} />
                            <ZAxis type="number" dataKey="z" range={[100, 500]} />
                            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({active, payload}) => {
                                if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                        <div className="bg-surface border border-white/10 p-3 rounded shadow-xl backdrop-blur-md">
                                            <div className="font-bold text-white mb-1 flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full" style={{backgroundColor: data.fill}}></div>
                                                {data.name}
                                            </div>
                                            <div className="text-[10px] text-secondary font-mono">Innovation Score: <span className="text-white">{data.x}%</span></div>
                                            <div className="text-[10px] text-secondary font-mono">Market Share: <span className="text-white">{data.y}%</span></div>
                                        </div>
                                    );
                                }
                                return null;
                            }}/>
                            <Scatter data={COMPETITOR_DATA} fill="#8884d8">
                                {COMPETITOR_DATA.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} strokeWidth={entry.name === 'LifeOS' ? 2 : 0} stroke={entry.name === 'LifeOS' ? '#2997ff' : 'none'} />
                                ))}
                            </Scatter>
                        </ScatterChart>
                    </ResponsiveContainer>
                 </div>
            </div>

             {/* Customer Persona Cards */}
             <div className="grid grid-cols-3 gap-6">
                {[
                    { title: 'The Bio-Optimizer', role: 'Health Tech Early Adopter', pain: 'Data silos between wearables', gain: 'Unified Health Dashboard', val: '$2.5k LTV', icon: Activity },
                    { title: 'The Serial Founder', role: 'Seed Stage CEO', pain: 'Financial obscurity & burn', gain: 'Real-time Runway Command', val: '$12k LTV', icon: TrendingUp },
                    { title: 'The Deep Worker', role: 'Senior Engineer', pain: 'Context switching fatigue', gain: 'Flow State Environment', val: '$1.8k LTV', icon: BrainCircuit },
                ].map((p, i) => (
                    <div key={i} className="glass-card p-5 border-t border-white/5 hover:border-neonRed/50 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-neonRed border border-white/5 group-hover:border-neonRed/30 transition-colors">
                                <p.icon size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm leading-tight">{p.title}</h4>
                                <div className="text-[10px] text-secondary uppercase tracking-wider">{p.role}</div>
                            </div>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                            <div className="text-[10px] bg-red-500/10 text-red-400 px-2 py-1.5 rounded border border-red-500/20 leading-tight">
                                <span className="font-bold opacity-70 mr-1">PAIN:</span> {p.pain}
                            </div>
                            <div className="text-[10px] bg-green-500/10 text-green-400 px-2 py-1.5 rounded border border-green-500/20 leading-tight">
                                <span className="font-bold opacity-70 mr-1">GAIN:</span> {p.gain}
                            </div>
                        </div>
                        
                        <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                            <span className="text-[9px] text-secondary uppercase">Projected Value</span>
                            <span className="font-mono text-neonRed font-bold text-xs">{p.val}</span>
                        </div>
                    </div>
                ))}
             </div>
        </div>
    );

    const renderCapital = () => (
         <div className="space-y-6 animate-in slide-in-from-right-8 duration-300 pb-12">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-2">
                        <Wallet size={20} className="text-neonGreen"/> Capital Stack Architecture
                    </h3>
                    <p className="text-xs text-secondary mt-1">Liquidity tracking and runway modeling.</p>
                </div>
                 <div className="flex bg-surfaceHighlight p-1 rounded-lg border border-white/10 h-8 items-center">
                    <span className="px-3 text-[10px] text-secondary font-mono">LIVE BANK FEED: MERCURY</span>
                </div>
            </div>

            {/* Total Capital Hero */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-2 glass-card p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-neonGreen/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <h4 className="text-xs font-mono text-secondary uppercase mb-2">Total Available Capital</h4>
                    <div className="text-5xl font-mono font-bold text-white tracking-tighter mb-4">$2,450,000.00</div>
                    
                    <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4">
                        <div>
                            <div className="text-[10px] text-secondary uppercase">Monthly Burn</div>
                            <div className="text-xl font-mono font-bold text-neonRed">$125k</div>
                        </div>
                        <div>
                            <div className="text-[10px] text-secondary uppercase">Runway</div>
                            <div className="text-xl font-mono font-bold text-neonOrange">19.6 Mo</div>
                        </div>
                        <div>
                            <div className="text-[10px] text-secondary uppercase">Zero Date</div>
                            <div className="text-xl font-mono font-bold text-white">May 2025</div>
                        </div>
                    </div>
                </div>

                {/* AI Insight Card */}
                <div className="glass-card p-6 border-l-2 border-neonCyan flex flex-col justify-between relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Bot size={40} className="text-neonCyan"/>
                     </div>
                     <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Bot size={16} className="text-neonCyan"/>
                            <span className="text-xs font-bold text-neonCyan uppercase tracking-widest">CFO Agent Insight</span>
                        </div>
                        <p className="text-xs text-secondary leading-relaxed mb-4">
                            Based on current burn velocity ($125k/mo) and projected Q4 revenue ($45k MRR), we are over-allocated in cloud infrastructure relative to user growth.
                        </p>
                     </div>
                     <div className="bg-black/40 p-3 rounded border border-white/10 mt-auto">
                        <div className="text-[10px] font-bold text-white mb-1 uppercase flex items-center gap-2">
                             <Zap size={10} className="text-neonGreen"/> Recommendation
                        </div>
                        <div className="text-[10px] text-neonGreen font-mono">Switch to Annual Reserved Instances. Savings: $42k/yr.</div>
                     </div>
                </div>
            </div>

            {/* Capital Distribution Chart */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-80">
                <div className="glass-card p-6 flex flex-col">
                    <h4 className="text-xs font-mono text-secondary uppercase mb-6 flex items-center gap-2">
                        <PieChart size={14}/> Capital Sources
                    </h4>
                    <div className="flex-1 min-h-0 relative">
                        <ResponsiveContainer width="100%" height="100%">
                             <RechartsPieChart>
                                <Pie
                                    data={[
                                        { name: 'VC (Series Seed)', value: 1200000, fill: '#2997ff' },
                                        { name: 'Venture Debt', value: 600000, fill: '#bf5af2' },
                                        { name: 'Revenue', value: 450000, fill: '#30d158' },
                                        { name: 'Grants', value: 200000, fill: '#ff9f0a' },
                                    ]}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {[
                                        { name: 'VC (Series Seed)', value: 1200000, fill: '#2997ff' },
                                        { name: 'Venture Debt', value: 600000, fill: '#bf5af2' },
                                        { name: 'Revenue', value: 450000, fill: '#30d158' },
                                        { name: 'Grants', value: 200000, fill: '#ff9f0a' },
                                    ].map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{backgroundColor:'#1c1c1e', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'8px', fontSize:'12px'}} 
                                    itemStyle={{color: '#fff'}}
                                    formatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
                                />
                             </RechartsPieChart>
                        </ResponsiveContainer>
                        {/* Legend Overlay */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                            <div className="text-[10px] text-secondary uppercase">Total</div>
                            <div className="text-sm font-bold text-white">$2.45M</div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 flex flex-col">
                    <h4 className="text-xs font-mono text-secondary uppercase mb-6 flex items-center gap-2">
                        <TrendingUp size={14}/> Runway Forecast
                    </h4>
                     <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                { month: 'Oct', balance: 2450 },
                                { month: 'Nov', balance: 2325 },
                                { month: 'Dec', balance: 2200 },
                                { month: 'Jan', balance: 2075 },
                                { month: 'Feb', balance: 1950 },
                                { month: 'Mar', balance: 1825 },
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} dy={10} />
                                <YAxis stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}k`} />
                                <Tooltip 
                                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                                    contentStyle={{backgroundColor:'#1c1c1e', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'8px', fontSize:'12px'}}
                                    formatter={(value) => [`$${value}k`, 'Balance']}
                                />
                                <Bar dataKey="balance" fill="#2997ff" radius={[4, 4, 0, 0]} barSize={20}>
                                    {
                                        [0,1,2,3,4,5].map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={`rgba(41, 151, 255, ${1 - index * 0.1})`} />
                                        ))
                                    }
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="h-full flex flex-col">
            <div className="flex gap-2 mb-6 border-b border-white/10 pb-2 overflow-x-auto">
                <button onClick={() => setTab('financials')} className={`px-6 py-2 text-xs font-mono uppercase tracking-widest transition-all whitespace-nowrap ${tab === 'financials' ? 'text-neonCyan bg-white/5 rounded-t border-b-2 border-neonCyan' : 'text-secondary hover:text-white hover:bg-white/5 rounded'}`}>Financials (Master)</button>
                <button onClick={() => setTab('market')} className={`px-6 py-2 text-xs font-mono uppercase tracking-widest transition-all whitespace-nowrap ${tab === 'market' ? 'text-neonRed bg-white/5 rounded-t border-b-2 border-neonRed' : 'text-secondary hover:text-white hover:bg-white/5 rounded'}`}>Market</button>
                <button onClick={() => setTab('capital')} className={`px-6 py-2 text-xs font-mono uppercase tracking-widest transition-all whitespace-nowrap ${tab === 'capital' ? 'text-neonOrange bg-white/5 rounded-t border-b-2 border-neonOrange' : 'text-secondary hover:text-white hover:bg-white/5 rounded'}`}>Capital</button>
                <button onClick={() => setTab('council')} className={`px-6 py-2 text-xs font-mono uppercase tracking-widest transition-all whitespace-nowrap ${tab === 'council' ? 'text-neonPurple bg-white/5 rounded-t border-b-2 border-neonPurple' : 'text-secondary hover:text-white hover:bg-white/5 rounded'}`}>Council</button>
                <button onClick={() => setTab('intel')} className={`px-6 py-2 text-xs font-mono uppercase tracking-widest transition-all whitespace-nowrap ${tab === 'intel' ? 'text-white bg-white/5 rounded-t border-b-2 border-white' : 'text-secondary hover:text-white hover:bg-white/5 rounded'}`}>Intel</button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
                {tab === 'financials' && renderFinancials()}
                {tab === 'market' && renderMarket()}
                {tab === 'capital' && renderCapital()}
                {tab === 'council' && renderCouncil()}
                {tab === 'intel' && renderIntel()}
            </div>
        </div>
    );
};

export default StartupWarRoom;