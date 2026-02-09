import React, { useState } from 'react';
import { Cpu, Music, Languages, BookOpen, Terminal, ExternalLink } from 'lucide-react';

const LearningCenter: React.FC = () => {
    const [activeTab, setActiveTab] = useState('tech');

    return (
        <div className="h-full flex flex-col animate-in zoom-in-95 duration-300">
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
                <button 
                    onClick={() => setActiveTab('tech')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg border backdrop-blur-md transition-all whitespace-nowrap text-xs font-bold tracking-wide ${activeTab === 'tech' ? 'bg-neonCyan/10 border-neonCyan text-neonCyan shadow-[0_0_15px_rgba(41,151,255,0.2)]' : 'bg-surface border-white/10 text-secondary hover:text-white hover:bg-white/5'}`}
                >
                    <Terminal size={14} /> TECHNICAL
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
                    <BookOpen size={14} /> AI TUTOR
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

                {activeTab === 'subjects' && (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                        <Cpu size={48} className="text-neonOrange mb-4 animate-pulse" />
                        <h3 className="text-xl font-bold text-white mb-2">External Intelligence Node</h3>
                        <p className="text-sm text-secondary mb-6 max-w-md">
                            Direct interface connection requires secure window context to bypass X-Frame-Options.
                        </p>
                        <a 
                            href="https://gemini.google.com/app" 
                            target="_blank" 
                            rel="noreferrer" 
                            className="bg-neonOrange/20 border border-neonOrange/50 text-neonOrange font-bold px-6 py-3 rounded hover:bg-neonOrange hover:text-black transition-all flex items-center gap-2"
                        >
                            Launch Gemini Console <ExternalLink size={14}/>
                        </a>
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