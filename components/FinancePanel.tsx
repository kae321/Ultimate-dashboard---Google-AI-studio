import React, { useState } from 'react';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ComposedChart, Bar, Cell } from 'recharts';
import { X, ArrowRight, Wallet, Activity, Plus, MoreHorizontal, CreditCard, Coins, Building, TrendingUp, ShieldCheck, AlertCircle, Lock, Zap } from 'lucide-react';

const candleData = [
  { name: 'Mon', high: 4500, low: 2000, open: 2400, close: 4000 },
  { name: 'Tue', high: 3200, low: 1000, open: 3000, close: 1398 },
  { name: 'Wed', high: 3000, low: 800, open: 2000, close: 980 },
  { name: 'Thu', high: 4200, low: 2500, open: 2780, close: 3908 },
  { name: 'Fri', high: 5000, low: 1800, open: 1890, close: 4800 },
];

// Process data to create [min, max] ranges for Recharts Bars
const processedCandleData = candleData.map(d => ({
  ...d,
  // The body ranges from min(open, close) to max(open, close)
  body: [Math.min(d.open, d.close), Math.max(d.open, d.close)],
  // The wick ranges from low to high
  wick: [d.low, d.high],
  color: d.close > d.open ? '#30d158' : '#ff453a'
}));

const FinancePanel: React.FC = () => {
  const [expandedCard, setExpandedCard] = useState<'assets' | 'liabilities' | null>(null);
  const [hoveredFlow, setHoveredFlow] = useState<{ label: string; amount: string; percentage: string; color: string; desc: string } | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const renderKanban = () => {
    if (!expandedCard) return null;
    
    const isAssets = expandedCard === 'assets';
    
    const assetColumns = [
        {
            id: 'liquid',
            title: 'Liquid & Cash',
            totalRaw: 245000,
            total: '$245,000',
            color: 'text-neonCyan',
            bg: 'bg-neonCyan',
            icon: <CreditCard size={14} />,
            items: [
                { name: 'Business Checking', val: '$120,000', sub: 'Mercury • Operating', trend: '+12%', risk: 'Low', liquidity: 'Instant' },
                { name: 'HYSA Reserve', val: '$100,000', sub: 'Wealthfront • 4.8% APY', trend: '+0.4%', risk: 'Low', liquidity: '24h' },
                { name: 'Petty Cash', val: '$25,000', sub: 'Float', trend: '0%', risk: 'Low', liquidity: 'Instant' }
            ]
        },
        {
            id: 'investments',
            title: 'Public Markets',
            totalRaw: 1250000,
            total: '$1,250,000',
            color: 'text-neonPurple',
            bg: 'bg-neonPurple',
            icon: <TrendingUp size={14} />,
            items: [
                { name: 'Vanguard VTSAX', val: '$850,000', sub: 'Index • Core', trend: '+5.2%', risk: 'Med', liquidity: 'T+2' },
                { name: 'Tech Growth Bundle', val: '$400,000', sub: 'ETF • High Risk', trend: '-1.2%', risk: 'High', liquidity: 'T+2' }
            ]
        },
        {
            id: 'alts',
            title: 'Alts & Crypto',
            totalRaw: 320000,
            total: '$320,000',
            color: 'text-neonGreen',
            bg: 'bg-neonGreen',
            icon: <Coins size={14} />,
            items: [
                { name: 'BTC Cold Storage', val: '$220,000', sub: 'Ledger • HODL', trend: '+15%', risk: 'High', liquidity: '24h' },
                { name: 'Angel Checks', val: '$100,000', sub: 'Illiquid • Series Seed', trend: 'N/A', risk: 'Extreme', liquidity: 'Years' }
            ]
        },
        {
            id: 'real',
            title: 'Real Assets',
            totalRaw: 3185000,
            total: '$3,185,000',
            color: 'text-neonOrange',
            bg: 'bg-neonOrange',
            icon: <Building size={14} />,
            items: [
                { name: 'Primary Residence', val: '$2,100,000', sub: 'Equity', trend: '+2%', risk: 'Low', liquidity: 'Months' },
                { name: 'Rental Unit A', val: '$1,085,000', sub: 'Cash Flowing', trend: '+4%', risk: 'Med', liquidity: 'Months' }
            ]
        }
    ];

    const liabilityColumns = [
        {
            id: 'short',
            title: 'Current Liabilities',
            totalRaw: 42500,
            total: '$42,500',
            color: 'text-neonRed',
            bg: 'bg-neonRed',
            icon: <Activity size={14} />,
            items: [
                { name: 'Amex Platinum', val: '$12,500', sub: 'Due in 4d', trend: 'Critical', risk: 'High', liquidity: 'Due' },
                { name: 'Payroll Pending', val: '$30,000', sub: 'Bi-weekly', trend: 'Scheduled', risk: 'Med', liquidity: 'Due' }
            ]
        },
        {
            id: 'long',
            title: 'Long-Term Debt',
            totalRaw: 0,
            total: '$0',
            color: 'text-neonOrange',
            bg: 'bg-neonOrange',
            icon: <Building size={14} />,
            items: [
                { name: 'Venture Debt', val: '$0', sub: 'Paid Off', trend: 'Clear', risk: 'Low', liquidity: 'N/A' }
            ]
        }
    ];

    const columns = isAssets ? assetColumns : liabilityColumns;
    const totalPortfolioValue = columns.reduce((acc, col) => acc + col.totalRaw, 0);

    return (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] flex items-center justify-center p-8 animate-in fade-in zoom-in-95 duration-200" onClick={() => setExpandedCard(null)}>
            <div className="bg-surface border border-white/10 w-full max-w-7xl h-[85vh] p-0 glass-panel relative overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-2xl" onClick={e => e.stopPropagation()}>
                
                {/* Modal Header */}
                <div className="p-6 border-b border-white/10 flex justify-between items-start bg-black/40">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                             <div className={`p-2.5 rounded-lg bg-white/5 border border-white/10 ${isAssets ? 'text-neonCyan' : 'text-neonRed'}`}>
                                <Wallet size={24} />
                             </div>
                             <div>
                                 <h2 className="text-2xl font-bold font-mono text-white uppercase tracking-widest leading-none">
                                    {isAssets ? 'Asset Allocation Matrix' : 'Liability Exposure'}
                                 </h2>
                                 <div className="flex items-center gap-2 mt-1.5">
                                     <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-secondary font-mono">REAL-TIME VALUATION</span>
                                     <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-secondary font-mono">SOURCE: PLAID/COINBASE</span>
                                 </div>
                             </div>
                        </div>
                    </div>
                    <div className="text-right">
                         <div className="text-xs text-secondary uppercase tracking-widest mb-1">Total {isAssets ? 'Valuation' : 'Exposure'}</div>
                         <div className={`text-4xl font-mono font-bold tracking-tighter ${isAssets ? 'text-white' : 'text-neonRed'}`}>
                            ${totalPortfolioValue.toLocaleString()}
                         </div>
                    </div>
                    <button onClick={() => setExpandedCard(null)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-secondary hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>
                
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${isAssets ? 'from-neonCyan via-neonPurple to-neonGreen' : 'from-neonRed via-neonOrange to-neonRed'}`}></div>

                {/* Kanban Columns */}
                <div className="flex gap-6 h-full p-8 overflow-x-auto scrollbar-hide bg-[#0c0c0e]">
                    {columns.map((col, idx) => {
                         const percentOfTotal = totalPortfolioValue > 0 ? Math.round((col.totalRaw / totalPortfolioValue) * 100) : 0;
                         
                         return (
                            <div key={idx} className="min-w-[340px] w-[340px] flex flex-col h-full animate-in slide-in-from-bottom-4 duration-500" style={{animationDelay: `${idx * 100}ms`}}>
                                {/* Column Header */}
                                <div className="bg-[#151517] border border-white/5 rounded-xl p-4 mb-4 flex flex-col group hover:border-white/10 transition-colors relative overflow-hidden">
                                    <div className={`absolute top-0 left-0 bottom-0 w-1 ${col.bg}`}></div>
                                    <div className="flex justify-between items-start mb-2 pl-3">
                                        <div className="text-xs font-mono text-secondary uppercase tracking-wider flex items-center gap-2 font-bold">
                                            {col.icon} {col.title}
                                        </div>
                                        <button className="text-secondary hover:text-white"><MoreHorizontal size={14}/></button>
                                    </div>
                                    <div className="pl-3">
                                        <div className="text-xl font-bold text-white tracking-tight">{col.total}</div>
                                        <div className="flex items-center gap-2 mt-2">
                                            <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                                                <div className={`h-full ${col.bg}`} style={{width: `${percentOfTotal}%`}}></div>
                                            </div>
                                            <div className={`text-[9px] font-mono ${col.color}`}>{percentOfTotal}%</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Items Container */}
                                <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1 pb-4">
                                    {col.items.map((item, sIdx) => (
                                        <div key={sIdx} className="bg-[#1c1c1e] p-4 rounded-xl border border-white/5 shadow-lg hover:border-white/20 hover:bg-[#252528] transition-all cursor-pointer group/item relative overflow-hidden transform hover:-translate-y-0.5 duration-200">
                                            {/* Top Row: Name and Value */}
                                            <div className="flex justify-between items-start mb-1">
                                                <div className="text-sm font-bold text-white leading-tight">{item.name}</div>
                                                <div className="text-sm font-mono text-white font-bold">{item.val}</div>
                                            </div>
                                            
                                            {/* Subtext */}
                                            <div className="text-[10px] text-secondary font-mono mb-3 truncate opacity-80">{item.sub}</div>
                                            
                                            {/* Tags Row */}
                                            <div className="flex items-center gap-2 border-t border-white/5 pt-3 mt-1">
                                                {/* Trend Tag */}
                                                <div className={`flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 rounded border ${item.trend.includes('+') ? 'text-neonGreen border-neonGreen/20 bg-neonGreen/5' : item.trend.includes('-') ? 'text-neonRed border-neonRed/20 bg-neonRed/5' : 'text-secondary border-white/10 bg-white/5'}`}>
                                                    <TrendingUp size={10} /> {item.trend}
                                                </div>
                                                
                                                {/* Liquidity Tag */}
                                                <div className="flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-secondary">
                                                    <Zap size={10} className={item.liquidity === 'Instant' ? 'text-neonOrange' : ''}/> {item.liquidity}
                                                </div>

                                                {/* Risk Tag (Right Aligned) */}
                                                <div className={`ml-auto flex items-center gap-1 text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                                                    item.risk === 'Low' ? 'text-neonCyan border-neonCyan/20 bg-neonCyan/5' : 
                                                    item.risk === 'Med' ? 'text-neonOrange border-neonOrange/20 bg-neonOrange/5' : 
                                                    'text-neonRed border-neonRed/20 bg-neonRed/5'
                                                }`}>
                                                    {item.risk === 'Low' ? <ShieldCheck size={10}/> : item.risk === 'Med' ? <AlertCircle size={10}/> : <Lock size={10}/>}
                                                    {item.risk}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <button className="w-full py-4 border border-dashed border-white/10 rounded-xl text-xs text-secondary hover:text-white hover:border-white/30 hover:bg-white/5 transition-all mt-2 uppercase tracking-wide flex items-center justify-center gap-2 group/btn">
                                        <div className="bg-white/10 p-1 rounded group-hover/btn:bg-neonCyan group-hover/btn:text-black transition-colors">
                                            <Plus size={12}/>
                                        </div>
                                        Add Position
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
  };

  return (
    <div className="space-y-6 relative animate-in fade-in slide-in-from-bottom-4 duration-500">
      {renderKanban()}
      
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <h2 className="text-lg font-mono font-bold text-primary tracking-tighter flex items-center gap-2">
            <Activity size={18} className="text-neonCyan"/>
            INSTITUTIONAL TERMINAL // FINANCE
        </h2>
        <div className="flex gap-4 font-mono text-xs">
           <span className="text-secondary px-3 py-1 bg-white/5 rounded border border-white/10">LIQUIDITY: <span className="text-neonCyan font-bold">LOW</span></span>
           <span className="text-secondary px-3 py-1 bg-white/5 rounded border border-white/10">RUNWAY: <span className="text-neonRed font-bold">2.4 MO</span></span>
        </div>
      </div>

      {/* Cards for Expansion */}
      <div className="grid grid-cols-2 gap-4">
        <div onClick={() => setExpandedCard('assets')} className="glass-card p-6 cursor-pointer hover:border-neonCyan hover:shadow-[0_0_20px_rgba(41,151,255,0.1)] transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-16 bg-neonCyan/5 rounded-full blur-3xl group-hover:bg-neonCyan/10 transition-colors pointer-events-none -mr-8 -mt-8"></div>
            <div className="relative z-10">
                <h3 className="text-secondary text-xs uppercase tracking-widest mb-1 group-hover:text-white transition-colors">Total Assets</h3>
                <div className="text-4xl font-mono font-bold text-white group-hover:text-neonCyan transition-colors tracking-tight">$5,000,000</div>
                <div className="text-[10px] text-neonCyan mt-3 flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity font-mono">View Allocation Breakdown <ArrowRight size={10} /></div>
            </div>
        </div>
        <div onClick={() => setExpandedCard('liabilities')} className="glass-card p-6 cursor-pointer hover:border-neonRed hover:shadow-[0_0_20px_rgba(255,69,58,0.1)] transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-16 bg-neonRed/5 rounded-full blur-3xl group-hover:bg-neonRed/10 transition-colors pointer-events-none -mr-8 -mt-8"></div>
            <div className="relative z-10">
                <h3 className="text-secondary text-xs uppercase tracking-widest mb-1 group-hover:text-white transition-colors">Total Liabilities</h3>
                <div className="text-4xl font-mono font-bold text-white group-hover:text-neonRed transition-colors tracking-tight">$42,500</div>
                <div className="text-[10px] text-neonRed mt-3 flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity font-mono">View Debt Exposure <ArrowRight size={10} /></div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 h-[500px]">
        {/* Main Chart (Candlestick Simulation) */}
        <div className="col-span-8 glass-panel p-6">
          <div className="flex justify-between mb-6">
            <h3 className="text-xs font-mono text-secondary uppercase tracking-widest">Market Volatility (OHLC)</h3>
            <div className="flex gap-3 text-[10px] text-secondary font-mono">
                <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-neonGreen rounded-full"></div> Bullish</span>
                <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-neonRed rounded-full"></div> Bearish</span>
            </div>
          </div>
          <div className="w-full h-[85%]">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={processedCandleData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                    
                    {/* Dual X-Axis Trick: One for Wicks, One for Bodies, allowing them to layer properly */}
                    <XAxis xAxisId="0" dataKey="name" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} dy={10} />
                    <XAxis xAxisId="1" dataKey="name" hide />
                    
                    <YAxis stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                    
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1c1c1e', borderColor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }} 
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    />
                    
                    {/* Wick Layer (Thin Bar) */}
                    <Bar xAxisId="0" dataKey="wick" barSize={2} fill="#52525b" radius={[2,2,2,2]} />
                    
                    {/* Body Layer (Thick Bar) */}
                    <Bar xAxisId="1" dataKey="body" barSize={12} radius={[2, 2, 2, 2]}>
                        {processedCandleData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sankey / Flow Visualization */}
        <div 
          className="col-span-4 glass-panel p-6 flex flex-col relative overflow-hidden" 
          onMouseMove={handleMouseMove} 
          onMouseLeave={() => setHoveredFlow(null)}
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-neonCyan opacity-50"></div>
            <div className="text-xs font-mono text-neonCyan font-bold mb-6 uppercase tracking-widest flex justify-between items-center">
                Capital Flow (Sankey)
                {hoveredFlow && <span className="animate-pulse text-[9px] text-white">LIVE DATA</span>}
            </div>
            
            <div className="flex-1 relative w-full h-full flex items-center justify-center">
                {/* Tooltip Overlay */}
                {hoveredFlow && (
                    <div 
                        className="absolute z-50 pointer-events-none bg-black/90 border p-3 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md flex flex-col gap-1 min-w-[160px] animate-in fade-in zoom-in-95 duration-150"
                        style={{ 
                            left: Math.min(mousePos.x + 15, 200), // Clamp to prevent overflow right (simplified)
                            top: Math.min(mousePos.y + 15, 300),
                            borderColor: hoveredFlow.color 
                        }}
                    >
                        <div className="text-[10px] text-secondary uppercase tracking-widest flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: hoveredFlow.color}}></div>
                            {hoveredFlow.label}
                        </div>
                        <div className="text-xl font-mono font-bold text-white flex justify-between items-end mt-1">
                            {hoveredFlow.amount}
                            <span className="text-xs font-normal opacity-80" style={{color: hoveredFlow.color}}>{hoveredFlow.percentage}</span>
                        </div>
                        <div className="w-full h-px bg-white/10 my-1"></div>
                        <div className="text-[9px] text-secondary/70 leading-tight font-sans">{hoveredFlow.desc}</div>
                    </div>
                )}

                {/* SVG Mockup of Sankey Flow */}
                <svg className="w-full h-full drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]" viewBox="0 0 200 300" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="gradIncome" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{stopColor:'rgba(41, 151, 255, 0.4)', stopOpacity:1}} />
                            <stop offset="100%" style={{stopColor:'rgba(41, 151, 255, 0.1)', stopOpacity:1}} />
                        </linearGradient>
                        <linearGradient id="gradProfit" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{stopColor:'rgba(48, 209, 88, 0.1)', stopOpacity:1}} />
                            <stop offset="100%" style={{stopColor:'rgba(48, 209, 88, 0.4)', stopOpacity:1}} />
                        </linearGradient>
                    </defs>
                    
                    {/* Left Node (Source) */}
                    <rect x="0" y="50" width="12" height="200" fill="#2997ff" rx="2" className="filter drop-shadow-lg" />
                    <text x="18" y="150" fill="white" fontSize="10" fontFamily="monospace" fontWeight="bold" className="neon-text">GROSS INC</text>
                    
                    {/* Right Nodes (Targets) */}
                    {/* Tax Node */}
                    <g className="cursor-pointer group"
                       onMouseEnter={() => setHoveredFlow({ label: 'Tax Provision', amount: '$4,500', percentage: '22%', color: '#ff453a', desc: 'Federal & State Income Tax reserve.' })}
                       onMouseLeave={() => setHoveredFlow(null)}
                    >
                        <rect x="188" y="20" width="12" height="50" fill="#ff453a" rx="2" className="filter drop-shadow-lg group-hover:brightness-125 transition-all" />
                        <text x="182" y="45" fill="#ff453a" fontSize="9" fontFamily="monospace" textAnchor="end" className="group-hover:text-white transition-colors">TAX</text>
                    </g>

                    {/* Opex Node */}
                    <g className="cursor-pointer group"
                       onMouseEnter={() => setHoveredFlow({ label: 'Op. Expenses', amount: '$8,200', percentage: '40%', color: '#ff9f0a', desc: 'Fixed costs, payroll, & server infra.' })}
                       onMouseLeave={() => setHoveredFlow(null)}
                    >
                        <rect x="188" y="100" width="12" height="80" fill="#ff9f0a" rx="2" className="filter drop-shadow-lg group-hover:brightness-125 transition-all" />
                        <text x="182" y="140" fill="#ff9f0a" fontSize="9" fontFamily="monospace" textAnchor="end" className="group-hover:text-white transition-colors">OPEX</text>
                    </g>

                    {/* Net Node */}
                    <g className="cursor-pointer group"
                       onMouseEnter={() => setHoveredFlow({ label: 'Net Profit', amount: '$7,800', percentage: '38%', color: '#30d158', desc: 'Free cash flow for reinvestment.' })}
                       onMouseLeave={() => setHoveredFlow(null)}
                    >
                        <rect x="188" y="220" width="12" height="60" fill="#30d158" rx="2" className="filter drop-shadow-lg group-hover:brightness-125 transition-all" />
                        <text x="182" y="250" fill="#30d158" fontSize="9" fontFamily="monospace" textAnchor="end" className="group-hover:text-white transition-colors">NET</text>
                    </g>

                    {/* Flow Paths - Curvy Bezier */}
                    {/* Path to Tax */}
                    <path 
                        d="M 12 150 C 100 150, 100 45, 188 45" 
                        stroke="rgba(255, 69, 58, 0.2)" 
                        fill="none" 
                        strokeWidth="20" 
                        className="hover:stroke-neonRed transition-colors cursor-pointer" 
                        style={{transitionDuration: '300ms'}} 
                        onMouseEnter={() => setHoveredFlow({ label: 'Tax Provision', amount: '$4,500', percentage: '22%', color: '#ff453a', desc: 'Federal & State Income Tax reserve.' })}
                        onMouseLeave={() => setHoveredFlow(null)}
                    />
                    
                    {/* Path to Opex */}
                    <path 
                        d="M 12 150 C 100 150, 100 140, 188 140" 
                        stroke="rgba(255, 159, 10, 0.2)" 
                        fill="none" 
                        strokeWidth="60" 
                        className="hover:stroke-neonOrange transition-colors cursor-pointer" 
                        style={{transitionDuration: '300ms'}} 
                        onMouseEnter={() => setHoveredFlow({ label: 'Op. Expenses', amount: '$8,200', percentage: '40%', color: '#ff9f0a', desc: 'Fixed costs, payroll, & server infra.' })}
                        onMouseLeave={() => setHoveredFlow(null)}
                    />
                    
                    {/* Path to Net */}
                    <path 
                        d="M 12 150 C 100 150, 100 250, 188 250" 
                        stroke="url(#gradProfit)" 
                        fill="none" 
                        strokeWidth="40" 
                        className="hover:stroke-neonGreen transition-colors cursor-pointer" 
                        style={{transitionDuration: '300ms'}} 
                        onMouseEnter={() => setHoveredFlow({ label: 'Net Profit', amount: '$7,800', percentage: '38%', color: '#30d158', desc: 'Free cash flow for reinvestment.' })}
                        onMouseLeave={() => setHoveredFlow(null)}
                    />
                </svg>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FinancePanel;