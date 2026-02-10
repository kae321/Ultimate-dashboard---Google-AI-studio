import React, { useState } from 'react';
import { Cpu, Music, Languages, BookOpen, Terminal, ExternalLink, Route, Map, Flag, CheckCircle2, Lock, ArrowRight, BrainCircuit, Timer, ChevronRight, LayoutList, Trophy, TrendingUp } from 'lucide-react';

interface LearningStep {
    id: number;
    title: string;
    duration: string;
    status: 'completed' | 'in-progress' | 'locked';
    desc: string;
}

interface LearningPath {
    id: string;
    title: string;
    subtitle: string;
    duration: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    progress: number;
    steps: LearningStep[];
}

const LEARNING_PATHS: LearningPath[] = [
    {
        id: 'python_mastery',
        title: 'Senior Python Developer',
        subtitle: 'From script kiddy to architect.',
        duration: '6 Months',
        difficulty: 'Advanced',
        progress: 40,
        steps: [
            { id: 1, title: 'Advanced Data Structures', duration: '4 Weeks', status: 'completed', desc: 'Deep dive into Heaps, Graphs, Trees, and Trie optimizations.' },
            { id: 2, title: 'Metaprogramming & Internals', duration: '3 Weeks', status: 'completed', desc: 'Decorators, Descriptors, and understanding the CPython GIL.' },
            { id: 3, title: 'AsyncIO & Concurrency', duration: '3 Weeks', status: 'in-progress', desc: 'Event loops, coroutines, and multiprocessing vs threading strategies.' },
            { id: 4, title: 'System Design for Scale', duration: '5 Weeks', status: 'locked', desc: 'Designing microservices, distributed caching, and message queues.' },
            { id: 5, title: 'Cloud Native Deployment', duration: '4 Weeks', status: 'locked', desc: 'Docker, Kubernetes, and CI/CD pipelines for Python apps.' }
        ]
    },
    {
        id: 'jazz_piano',
        title: 'Master Jazz Piano',
        subtitle: 'Harmonic complexity and improvisation.',
        duration: '12 Months',
        difficulty: 'Expert',
        progress: 15,
        steps: [
            { id: 1, title: 'Major/Minor Scales & Modes', duration: '4 Weeks', status: 'completed', desc: 'Fluency in all 12 keys, Ionan to Locrian modes.' },
            { id: 2, title: 'ii-V-I Voicings (Type A/B)', duration: '6 Weeks', status: 'in-progress', desc: 'Rootless voicings, shell voicings, and voice leading.' },
            { id: 3, title: 'Bebop Scales & Enclosures', duration: '8 Weeks', status: 'locked', desc: 'Chromatic approach notes and linear improvisation techniques.' },
            { id: 4, title: 'Advanced Reharmonization', duration: '6 Weeks', status: 'locked', desc: 'Tritone substitution, Coltrane changes, and dim7 passing chords.' },
            { id: 5, title: 'Polyrhythms & Comping', duration: '4 Weeks', status: 'locked', desc: 'Rhythmic independence and interactive accompaniment.' }
        ]
    },
    {
        id: 'quant_trading',
        title: 'Algorithmic Trading',
        subtitle: 'Market microstructure & alpha generation.',
        duration: '8 Months',
        difficulty: 'Expert',
        progress: 0,
        steps: [
            { id: 1, title: 'Financial Markets 101', duration: '2 Weeks', status: 'in-progress', desc: 'Order books, liquidity, spreads, and market participants.' },
            { id: 2, title: 'Time Series Analysis', duration: '6 Weeks', status: 'locked', desc: 'Stationarity, cointegration, ARIMA/GARCH models.' },
            { id: 3, title: 'Backtesting Engines', duration: '4 Weeks', status: 'locked', desc: 'Event-driven architecture and avoiding lookahead bias.' }
        ]
    }
];

const LearningCenter: React.FC = () => {
    const [activeTab, setActiveTab] = useState('tech');
    const [selectedPathId, setSelectedPathId] = useState<string | null>(null);

    const activePath = LEARNING_PATHS.find(p => p.id === selectedPathId);

    return (
        <div className="h-full flex flex-col animate-in zoom-in-95 duration-300">
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                <button 
                    onClick={() => setActiveTab('tech')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg border backdrop-blur-md transition-all whitespace-nowrap text-xs font-bold tracking-wide ${activeTab === 'tech' ? 'bg-neonCyan/10 border-neonCyan text-neonCyan shadow-[0_0_15px_rgba(41,151,255,0.2)]' : 'bg-surface border-white/10 text-secondary hover:text-white hover:bg-white/5'}`}
                >
                    <Terminal size={14} /> TECHNICAL
                </button>
                <button 
                    onClick={() => setActiveTab('paths')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg border backdrop-blur-md transition-all whitespace-nowrap text-xs font-bold tracking-wide ${activeTab === 'paths' ? 'bg-white/10 border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'bg-surface border-white/10 text-secondary hover:text-white hover:bg-white/5'}`}
                >
                    <Route size={14} /> PATHS
                </button>
                <button 
                    onClick={() => setActiveTab('lang')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg border backdrop-blur-md transition-all whitespace-nowrap text-xs font-bold tracking-wide ${activeTab === 'lang' ? 'bg-neonPurple/10 border-neonPurple text-neonPurple shadow-[0_0_15px_rgba(191,90,242,0.2)]' : 'bg-surface border-white/10 text-secondary hover:text-white hover:bg-white/5'}`}
                >
                    <Languages size={14} /> LINGUISTICS
                </button>
                <button 
                    onClick={() => setActiveTab('music')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg border backdrop-blur-md transition-all whitespace-nowrap text-xs font-bold tracking-wide ${activeTab === 'music' ? 'bg-neonGreen/10 border-neonGreen text-neonGreen shadow-[0_0_15px_rgba(48,209,88,0.2)]' : 'bg-surface border-white/10 text-secondary hover:text-white hover:bg-white/5'}`}
                >
                    <Music size={14} /> INSTRUMENTS
                </button>
                <button 
                    onClick={() => setActiveTab('subjects')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg border backdrop-blur-md transition-all whitespace-nowrap text-xs font-bold tracking-wide ${activeTab === 'subjects' ? 'bg-neonOrange/10 border-neonOrange text-neonOrange shadow-[0_0_15px_rgba(255,159,10,0.2)]' : 'bg-surface border-white/10 text-secondary hover:text-white hover:bg-white/5'}`}
                >
                    <BookOpen size={14} /> SUBJECTS
                </button>
            </div>

            <div className="flex-1 glass-panel p-0 overflow-hidden relative border border-white/10 bg-black/40">
                {activeTab === 'tech' && (
                    <div className="p-8 grid grid-cols-3 gap-6">
                        <div className="col-span-1 bg-surface p-6 rounded-xl border border-white/10 flex flex-col items-center text-center hover:border-neonCyan hover:bg-white/5 transition-all group cursor-pointer relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-neonCyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6 border border-white/10 group-hover:border-neonCyan group-hover:shadow-[0_0_15px_rgba(41,151,255,0.3)] transition-all">
                                <span className="text-2xl font-mono text-neonCyan">&lt;/&gt;</span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Python Mastery</h3>
                            <div className="w-full bg-surfaceHighlight h-1.5 rounded-full mb-4 overflow-hidden"><div className="w-[65%] bg-neonCyan h-full rounded-full"></div></div>
                            <p className="text-xs text-secondary leading-relaxed">Advanced Data Structures & Algorithms</p>
                        </div>
                        <div className="col-span-1 bg-surface p-6 rounded-xl border border-white/10 flex flex-col items-center text-center hover:border-neonCyan hover:bg-white/5 transition-all group cursor-pointer relative overflow-hidden">
                             <div className="absolute inset-0 bg-gradient-to-br from-neonCyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                             <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6 border border-white/10 group-hover:border-neonCyan group-hover:shadow-[0_0_15px_rgba(41,151,255,0.3)] transition-all">
                                <span className="text-xl font-mono text-neonCyan font-bold">C++</span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Systems Programming</h3>
                            <div className="w-full bg-surfaceHighlight h-1.5 rounded-full mb-4 overflow-hidden"><div className="w-[30%] bg-neonCyan h-full rounded-full"></div></div>
                            <p className="text-xs text-secondary leading-relaxed">Memory Management & Pointers</p>
                        </div>
                    </div>
                )}

                {activeTab === 'paths' && (
                    <div className="h-full flex flex-col">
                        {selectedPathId && activePath ? (
                            <div className="flex-1 flex flex-col animate-in slide-in-from-right-8 duration-300">
                                {/* Path Header */}
                                <div className="p-6 border-b border-white/10 bg-black/40 flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <button 
                                            onClick={() => setSelectedPathId(null)} 
                                            className="p-2 hover:bg-white/10 rounded-full text-secondary hover:text-white transition-colors"
                                        >
                                            <ArrowRight size={20} className="rotate-180"/>
                                        </button>
                                        <div>
                                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                                {activePath.title} 
                                                <span className={`text-[10px] px-2 py-0.5 rounded border ${
                                                    activePath.difficulty === 'Expert' ? 'border-neonRed text-neonRed' : 
                                                    activePath.difficulty === 'Advanced' ? 'border-neonOrange text-neonOrange' : 
                                                    'border-neonGreen text-neonGreen'
                                                }`}>
                                                    {activePath.difficulty}
                                                </span>
                                            </h2>
                                            <p className="text-xs text-secondary mt-1">{activePath.subtitle}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-mono font-bold text-neonCyan">{activePath.progress}%</div>
                                        <div className="text-[10px] text-secondary uppercase">Path Completion</div>
                                    </div>
                                </div>

                                {/* Timeline Visualization */}
                                <div className="flex-1 overflow-y-auto p-8 relative">
                                    <div className="max-w-3xl mx-auto relative">
                                        {/* Vertical Guide Line */}
                                        <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-neonCyan via-white/20 to-white/5"></div>
                                        
                                        <div className="space-y-8">
                                            {activePath.steps.map((step, idx) => {
                                                const isCompleted = step.status === 'completed';
                                                const isInProgress = step.status === 'in-progress';
                                                const isLocked = step.status === 'locked';
                                                
                                                return (
                                                    <div key={step.id} className="relative pl-24 group">
                                                        {/* Node on Line */}
                                                        <div className={`absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 transition-all ${
                                                            isCompleted ? 'bg-neonGreen border-neonGreen text-black' : 
                                                            isInProgress ? 'bg-black border-neonCyan text-neonCyan shadow-[0_0_15px_rgba(41,151,255,0.4)] scale-110' : 
                                                            'bg-black border-white/10 text-secondary'
                                                        }`}>
                                                            {isCompleted ? <CheckCircle2 size={14} /> : 
                                                             isLocked ? <Lock size={12} /> : 
                                                             <div className="w-2 h-2 rounded-full bg-neonCyan animate-pulse"></div>}
                                                        </div>

                                                        {/* Connection to Line */}
                                                        <div className={`absolute left-8 top-1/2 -translate-y-1/2 w-16 h-0.5 ${
                                                            isCompleted ? 'bg-neonGreen/50' : 
                                                            isInProgress ? 'bg-neonCyan/50' : 
                                                            'bg-white/5'
                                                        }`}></div>

                                                        {/* Card */}
                                                        <div className={`p-5 rounded-xl border transition-all ${
                                                            isInProgress ? 'bg-surface border-neonCyan/50 shadow-[0_0_20px_rgba(41,151,255,0.1)]' : 
                                                            isCompleted ? 'bg-surface/50 border-neonGreen/30 opacity-70 hover:opacity-100' :
                                                            'bg-black/20 border-white/5 opacity-50'
                                                        }`}>
                                                            <div className="flex justify-between items-start mb-2">
                                                                <h4 className={`text-sm font-bold ${isInProgress ? 'text-white' : 'text-secondary'}`}>{step.title}</h4>
                                                                <div className="flex items-center gap-1.5 text-[10px] font-mono text-secondary bg-black/40 px-2 py-0.5 rounded">
                                                                    <Timer size={10} /> {step.duration}
                                                                </div>
                                                            </div>
                                                            <p className="text-xs text-secondary leading-relaxed">{step.desc}</p>
                                                            
                                                            {isInProgress && (
                                                                <div className="mt-4 pt-3 border-t border-white/5 flex gap-2">
                                                                    <button className="flex-1 py-1.5 text-[10px] font-bold bg-neonCyan/10 text-neonCyan border border-neonCyan/30 rounded hover:bg-neonCyan/20 transition-colors">
                                                                        CONTINUE LESSON
                                                                    </button>
                                                                    <button className="px-3 py-1.5 text-[10px] font-bold bg-white/5 text-secondary border border-white/10 rounded hover:text-white hover:bg-white/10">
                                                                        RESOURCES
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                            
                                            {/* Final Trophy Node */}
                                            <div className="relative pl-24 opacity-40">
                                                <div className="absolute left-4 top-0 w-8 h-8 rounded-full border border-white/10 bg-black flex items-center justify-center text-secondary">
                                                    <Flag size={14} />
                                                </div>
                                                <div className="p-4 border border-dashed border-white/10 rounded-xl text-xs text-center text-secondary font-mono">
                                                    CERTIFICATION GATE // FINAL PROJECT
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="p-8 animate-in fade-in duration-300">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                            <Map className="text-white" size={24}/> Learning Trajectories
                                        </h2>
                                        <p className="text-xs text-secondary mt-1">Select a strategic objective to initialize a guided curriculum.</p>
                                    </div>
                                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded text-xs text-secondary hover:text-white hover:bg-white/10 transition-colors">
                                        <BrainCircuit size={14} /> Generate Custom Path (AI)
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {LEARNING_PATHS.map((path) => (
                                        <div 
                                            key={path.id}
                                            onClick={() => setSelectedPathId(path.id)}
                                            className="group relative bg-surface p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer overflow-hidden flex flex-col h-64"
                                        >
                                            {/* Hover Gradient */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                                            
                                            <div className="flex justify-between items-start mb-4 relative z-10">
                                                <div className={`p-3 rounded-lg bg-black border border-white/10 ${
                                                    path.id === 'python_mastery' ? 'text-neonCyan' : 
                                                    path.id === 'jazz_piano' ? 'text-neonPurple' : 
                                                    'text-neonOrange'
                                                }`}>
                                                    {path.id === 'python_mastery' ? <Terminal size={20}/> : 
                                                     path.id === 'jazz_piano' ? <Music size={20}/> : 
                                                     <TrendingUp size={20} className="rotate-0"/>}
                                                </div>
                                                <div className={`text-[10px] px-2 py-0.5 rounded border font-mono font-bold ${
                                                     path.difficulty === 'Expert' ? 'border-neonRed text-neonRed' : 
                                                     path.difficulty === 'Advanced' ? 'border-neonOrange text-neonOrange' : 
                                                     'border-neonGreen text-neonGreen'
                                                }`}>
                                                    {path.difficulty}
                                                </div>
                                            </div>
                                            
                                            <div className="relative z-10">
                                                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-neonCyan transition-colors">{path.title}</h3>
                                                <p className="text-xs text-secondary mb-4 line-clamp-2">{path.subtitle}</p>
                                            </div>

                                            <div className="mt-auto relative z-10">
                                                <div className="flex justify-between text-[10px] text-secondary mb-2 font-mono">
                                                    <span className="flex items-center gap-1"><Timer size={10}/> {path.duration}</span>
                                                    <span>{path.progress}% Complete</span>
                                                </div>
                                                <div className="w-full bg-black h-1.5 rounded-full overflow-hidden border border-white/5">
                                                    <div 
                                                        className={`h-full rounded-full ${
                                                            path.progress > 0 ? (path.id === 'python_mastery' ? 'bg-neonCyan' : path.id === 'jazz_piano' ? 'bg-neonPurple' : 'bg-neonOrange') : 'bg-transparent'
                                                        }`} 
                                                        style={{width: `${path.progress}%`}}
                                                    ></div>
                                                </div>
                                            </div>
                                            
                                            <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                                <ChevronRight className="text-white" size={20} />
                                            </div>
                                        </div>
                                    ))}
                                    
                                    {/* Placeholder for New Path */}
                                    <div className="border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center p-6 text-secondary hover:text-white hover:border-white/30 transition-all cursor-pointer bg-white/5 hover:bg-white/10">
                                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                            <LayoutList size={24} />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-widest">Browse Catalog</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'subjects' && (
                    <div className="w-full h-full bg-[#131314]">
                        <iframe 
                            src="https://gemini.google.com/app" 
                            className="w-full h-full border-0"
                            allow="clipboard-write; microphone"
                            title="Gemini Interface"
                        />
                    </div>
                )}
                
                {activeTab === 'lang' && (
                    <div className="p-8 grid grid-cols-2 gap-8 h-full items-center">
                        <div className="glass-card p-8 flex flex-col h-full justify-center border-t-2 border-neonPurple group hover:bg-white/5 transition-colors">
                            <h3 className="text-3xl font-bold text-white mb-6">Spanish (Español)</h3>
                            <div className="flex justify-between text-xs text-secondary mb-2 font-mono uppercase">
                                <span>Progress</span>
                                <span className="text-neonPurple">B1 Intermediate</span>
                            </div>
                            <div className="w-full bg-surfaceHighlight h-3 rounded-full mb-8 relative overflow-hidden">
                                <div className="absolute top-0 left-0 bottom-0 w-[45%] bg-neonPurple shadow-[0_0_15px_rgba(191,90,242,0.8)]"></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-black/30 p-4 rounded border border-white/5 text-center"><div className="text-2xl font-bold text-white mb-1">1,240</div><div className="text-[10px] text-secondary uppercase">Vocab Words</div></div>
                                <div className="bg-black/30 p-4 rounded border border-white/5 text-center"><div className="text-2xl font-bold text-white mb-1">45h</div><div className="text-[10px] text-secondary uppercase">Listening Time</div></div>
                            </div>
                        </div>
                        <div className="glass-card p-8 flex flex-col h-full justify-center group hover:bg-white/5 transition-colors">
                            <h3 className="text-3xl font-bold text-white mb-6">Mandarin (中文)</h3>
                            <div className="flex justify-between text-xs text-secondary mb-2 font-mono uppercase">
                                <span>Progress</span>
                                <span className="text-white">A1 Beginner</span>
                            </div>
                             <div className="w-full bg-surfaceHighlight h-3 rounded-full mb-8 relative overflow-hidden">
                                <div className="absolute top-0 left-0 bottom-0 w-[10%] bg-neonPurple shadow-[0_0_15px_rgba(191,90,242,0.8)]"></div>
                            </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="bg-black/30 p-4 rounded border border-white/5 text-center"><div className="text-2xl font-bold text-white mb-1">150</div><div className="text-[10px] text-secondary uppercase">Characters</div></div>
                                <div className="bg-black/30 p-4 rounded border border-white/5 text-center"><div className="text-2xl font-bold text-white mb-1">12h</div><div className="text-[10px] text-secondary uppercase">Listening Time</div></div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'music' && (
                    <div className="p-8 flex flex-col h-full">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <h3 className="text-3xl font-bold text-white">Piano Mastery</h3>
                                <p className="text-neonGreen font-mono mt-2 flex items-center gap-2"><Music size={14}/> Current Piece: "Clair de Lune" - Debussy</p>
                            </div>
                            <div className="text-right">
                                <div className="text-5xl font-bold text-white tracking-tighter">35%</div>
                                <div className="text-xs text-secondary uppercase tracking-widest mt-1">COMPLETION</div>
                            </div>
                        </div>
                        
                        <div className="flex-1 bg-black/40 rounded-xl border border-white/10 relative flex items-center justify-center p-8">
                            <div className="grid grid-cols-14 gap-1 h-48 w-full max-w-5xl">
                                {[...Array(14)].map((_, i) => (
                                    <div key={i} className={`relative rounded-b-lg transition-all hover:scale-[1.02] cursor-pointer shadow-lg ${[1,3,6,8,10,13].includes(i % 14) ? 'bg-black h-32 -mx-4 z-10 w-12 border border-white/20' : 'bg-white h-full w-full'}`}>
                                         <div className={`absolute bottom-4 left-0 right-0 text-center text-[8px] font-bold ${[1,3,6,8,10,13].includes(i % 14) ? 'text-gray-500' : 'text-gray-400'}`}>{i + 1}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LearningCenter;