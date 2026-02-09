import React, { useState } from 'react';
import { SystemMode, SystemState } from '../types';
import { Lock, Play, AlertTriangle, ShieldCheck, Skull, Activity, Loader2, XCircle, Target, BrainCircuit, AlertOctagon } from 'lucide-react';
import { triggerWebhook } from '../services/integrationService';

interface ModeControllerProps {
    currentState: SystemState;
    onUpdateState: (newState: Partial<SystemState>) => void;
}

interface BrutalRationale {
    justification: string;
    correction: string;
    risk: string;
}

const ANALYSES: BrutalRationale[] = [
    {
        justification: "Velocity deviation detected (-22% vs Target). Standard enforcement insufficient for current deadlines.",
        correction: "All notification buffers removed. 4h Deep Work blocks mandatory. Social blocks locked.",
        risk: "High probability of cognitive fatigue. Social isolation risk: Critical. Recovery required post-sprint."
    },
    {
        justification: "System coherence degrading. Distraction vector count > 5 in last hour.",
        correction: "Total environmental lock. Noise cancellation mandated. Network whitelist active.",
        risk: "Psychological strain elevated. Irritability forecast: High."
    },
    {
        justification: "Strategic objective risk. Financial runway burn rate exceeds safe parameters.",
        correction: "Spending freezes. Emergency revenue sprint protocols engaged. Sleep optionality removed.",
        risk: "Cortisol spike imminent. Long-term health trade-off acknowledged."
    }
];

const ModeController: React.FC<ModeControllerProps> = ({ currentState, onUpdateState }) => {
    const [isGateOpen, setIsGateOpen] = useState(false);
    const [showBrutalConfirm, setShowBrutalConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [aiRationale, setAiRationale] = useState<BrutalRationale | null>(null);
    
    const [checks, setChecks] = useState({
        simComplete: false,
        coherence: false,
        noConflicts: false,
        survivability: false,
        consent: false
    });

    const allChecksPassed = Object.values(checks).every(Boolean);

    const logChange = async (eventType: string, details: any) => {
        const webhookUrl = currentState.webhooks.n8nOrchestrator || currentState.webhooks.googleSheets;
        
        if (!webhookUrl) {
             console.warn('No webhook URL configured. Event not logged:', eventType);
             return;
        }

        await triggerWebhook(webhookUrl, {
            timestamp: new Date().toISOString(),
            event: eventType,
            systemState: {
                mode: currentState.mode,
                distressLevel: currentState.distressLevel
            },
            ...details
        });
    };

    const activateLiveMode = async () => {
        if (!allChecksPassed) return;
        setIsLoading(true);
        
        try {
            await logChange('ACTIVATION_LIVE_MODE', {
                preconditions: checks,
                userConsent: true,
                message: "System transitioned from Simulation to Live. All agents authorized for reality interaction."
            });

            onUpdateState({ 
                mode: SystemMode.LIVE, 
                userConsentGiven: true, 
                lastSync: new Date().toISOString() 
            });
            setIsGateOpen(false);
        } finally {
            setIsLoading(false);
        }
    };

    const handleBrutalToggle = () => {
        if (isLoading) return;

        if (currentState.mode === SystemMode.LIVE) {
            // Simulate AI generating analysis
            const randomAnalysis = ANALYSES[Math.floor(Math.random() * ANALYSES.length)];
            setAiRationale(randomAnalysis);
            setShowBrutalConfirm(true);
        } else if (currentState.mode === SystemMode.BRUTAL) {
            setMode(SystemMode.LIVE);
        }
    };

    const setMode = async (mode: SystemMode) => {
        if (isLoading) return;
        setIsLoading(true);

        try {
            const isBrutal = mode === SystemMode.BRUTAL;
            const eventType = isBrutal ? 'ENTER_BRUTAL_MODE' : 'EXIT_BRUTAL_MODE';
            
            await logChange(eventType, {
                trigger: 'MANUAL_USER_TOGGLE',
                approved: true,
                rationale: isBrutal ? aiRationale : null,
                details: isBrutal 
                    ? "User explicitly authorized Brutal Mode based on AI justification." 
                    : "User de-escalated to standard mode."
            });

            onUpdateState({ mode });
            setShowBrutalConfirm(false);
        } catch (error) {
            console.error("Failed to change mode:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRejectBrutal = async () => {
        if (isLoading) return;
        setIsLoading(true);

        try {
            await logChange('REJECT_BRUTAL_MODE', {
                trigger: 'MANUAL_USER_TOGGLE',
                approved: false,
                rationale: aiRationale,
                details: "User declined escalation to Brutal Mode."
            });
            setShowBrutalConfirm(false);
        } catch (error) {
            console.error("Failed to log rejection:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (currentState.mode === SystemMode.SIMULATION) {
        if (!isGateOpen) {
            return (
                <div className="p-4 bg-surface border border-white/10 mt-8 rounded-lg animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
                                <Activity size={16} className="text-neonCyan"/> SIMULATION MODE ACTIVE
                            </h3>
                            <p className="text-xs text-secondary mt-1">System is currently disconnected from reality. Actions are sandboxed.</p>
                        </div>
                        <button 
                            onClick={() => setIsGateOpen(true)}
                            className="bg-surfaceHighlight border border-white/10 text-primary px-4 py-2 text-xs font-mono hover:bg-white/5 transition-colors flex items-center gap-2 rounded hover:border-neonCyan/50"
                        >
                            <Play size={14} className="text-neonCyan" />
                            INITIATE LIVE ACTIVATION
                        </button>
                    </div>
                </div>
            );
        }

        return (
            <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-300">
                <div className="w-full max-w-2xl bg-surface border border-neonRed p-8 relative rounded-lg shadow-[0_0_50px_rgba(255,69,58,0.15)] overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-neonRed"></div>
                    <button onClick={() => setIsGateOpen(false)} className="absolute top-4 right-4 text-secondary hover:text-white transition-colors"><XCircle size={20}/></button>
                    
                    <h2 className="text-xl font-bold text-neonRed mb-6 flex items-center gap-3 font-mono tracking-tight">
                        <AlertTriangle className="animate-pulse" />
                        IRREVERSIBILITY GATE // LIVE_ACTIVATION
                    </h2>
                    
                    <div className="space-y-4 mb-8">
                        <label className="flex items-center gap-3 p-3 border border-white/10 rounded cursor-pointer hover:bg-surfaceHighlight/20 transition-colors group">
                            <input type="checkbox" checked={checks.simComplete} onChange={e => setChecks({...checks, simComplete: e.target.checked})} className="accent-neonRed w-4 h-4" />
                            <span className="text-sm text-secondary group-hover:text-white transition-colors">Simulation minimum duration satisfied (72h)</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 border border-white/10 rounded cursor-pointer hover:bg-surfaceHighlight/20 transition-colors group">
                            <input type="checkbox" checked={checks.coherence} onChange={e => setChecks({...checks, coherence: e.target.checked})} className="accent-neonRed w-4 h-4" />
                            <span className="text-sm text-secondary group-hover:text-white transition-colors">System coherence score ≥ 95%</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 border border-white/10 rounded cursor-pointer hover:bg-surfaceHighlight/20 transition-colors group">
                            <input type="checkbox" checked={checks.noConflicts} onChange={e => setChecks({...checks, noConflicts: e.target.checked})} className="accent-neonRed w-4 h-4" />
                            <span className="text-sm text-secondary group-hover:text-white transition-colors">No unresolved critical conflicts between Domain Councils</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 border border-white/10 rounded cursor-pointer hover:bg-surfaceHighlight/20 transition-colors group">
                            <input type="checkbox" checked={checks.survivability} onChange={e => setChecks({...checks, survivability: e.target.checked})} className="accent-neonRed w-4 h-4" />
                            <span className="text-sm text-secondary group-hover:text-white transition-colors">Schedule survivability deemed viable</span>
                        </label>
                        <div className="h-px bg-white/10 my-4"></div>
                        <label className="flex items-center gap-3 p-3 border border-neonRed/30 bg-neonRed/5 cursor-pointer hover:bg-neonRed/10 transition-colors rounded">
                            <input type="checkbox" checked={checks.consent} onChange={e => setChecks({...checks, consent: e.target.checked})} className="accent-neonRed w-4 h-4" />
                            <span className="text-sm text-neonRed font-bold">I acknowledge that Live actions affect real records. Discomfort will increase.</span>
                        </label>
                    </div>

                    <button 
                        onClick={activateLiveMode}
                        disabled={!allChecksPassed || isLoading}
                        className={`w-full py-4 text-center font-bold tracking-[0.2em] transition-all rounded flex items-center justify-center gap-2 font-mono ${allChecksPassed ? 'bg-neonRed text-white hover:bg-red-600 hover:shadow-[0_0_20px_rgba(255,69,58,0.4)]' : 'bg-surfaceHighlight text-secondary cursor-not-allowed border border-white/5'}`}
                    >
                        {isLoading ? <Loader2 size={16} className="animate-spin"/> : <Play size={16} fill="currentColor" />}
                        {isLoading ? 'ACTIVATING...' : 'ACTIVATE LIVE MODE'}
                    </button>
                </div>
            </div>
        );
    }

    // Live Mode Controls
    const isBrutal = currentState.mode === SystemMode.BRUTAL;

    return (
        <>
            <div className={`p-4 bg-surface border mt-8 transition-colors rounded-lg flex justify-between items-center ${isBrutal ? 'border-neonRed/50 shadow-[0_0_20px_rgba(255,69,58,0.1)]' : 'border-white/10'}`}>
                <div>
                    <h3 className="text-sm font-bold text-primary flex items-center gap-2 font-mono">
                        {isBrutal ? <Skull size={16} className="text-neonRed animate-pulse" /> : <ShieldCheck size={16} className="text-neonGreen"/>}
                        {isBrutal ? 'BRUTAL MODE ENGAGED' : 'SYSTEM LIVE // STANDARD'}
                    </h3>
                    <p className="text-xs text-secondary mt-1">
                        {isBrutal ? 'Comfort logic suspended. Maximum enforcement active.' : 'Standard enforcement active. Nominal parameters.'}
                    </p>
                </div>
                <div className="flex items-center gap-6">
                         <div className="text-right">
                            <div className="text-[9px] font-mono text-secondary uppercase tracking-wider">SYSTEM PRESSURE</div>
                            <div className={`text-xs font-bold font-mono ${isBrutal ? 'text-neonRed animate-pulse' : 'text-neonGreen'}`}>
                                {isBrutal ? 'MAXIMUM (CRITICAL)' : 'NOMINAL (STD)'}
                            </div>
                         </div>
                         
                         <div className="flex items-center gap-2">
                             <span className={`text-[9px] font-bold ${!isBrutal ? 'text-white' : 'text-secondary'}`}>STD</span>
                             <button 
                                onClick={handleBrutalToggle}
                                disabled={isLoading}
                                className={`w-12 h-6 rounded-full relative transition-all duration-300 focus:outline-none ${isLoading ? 'opacity-50 cursor-wait' : ''} ${isBrutal ? 'bg-neonRed shadow-[0_0_10px_rgba(255,69,58,0.4)]' : 'bg-surfaceHighlight border border-white/20'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-sm ${isBrutal ? 'left-7' : 'left-1'}`}></div>
                             </button>
                             <span className={`text-[9px] font-bold ${isBrutal ? 'text-neonRed' : 'text-secondary'}`}>BRUTAL</span>
                         </div>
                </div>
            </div>

            {/* Brutal Mode Confirmation Modal */}
            {showBrutalConfirm && aiRationale && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-200">
                    <div className="bg-surface border border-neonRed p-6 max-w-md w-full shadow-[0_0_50px_rgba(255,69,58,0.2)] rounded-xl relative overflow-hidden">
                        {/* Ambient Red Glow */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-neonRed/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                        <div className="flex items-center gap-3 text-neonRed mb-6 border-b border-neonRed/20 pb-4 relative z-10">
                            <Skull size={28} className="animate-pulse" />
                            <div>
                                <h3 className="text-xl font-bold font-mono tracking-tighter">BRUTAL MODE ENGAGED</h3>
                                <div className="text-[10px] text-neonRed/70 font-mono tracking-widest">ENFORCEMENT PROTOCOL: MAXIMUM</div>
                            </div>
                        </div>
                        
                        <div className="space-y-4 mb-8 relative z-10">
                            <div className="flex items-center gap-2 mb-2 text-neonRed/50 font-mono text-[10px] uppercase tracking-widest">
                                <BrainCircuit size={12} /> AI Analysis Log
                            </div>

                            <div className="bg-neonRed/5 p-3 rounded border border-neonRed/10">
                                <div className="text-[10px] font-bold text-neonRed uppercase tracking-widest mb-1 flex items-center gap-2">
                                    <Target size={10} /> Justification
                                </div>
                                <p className="text-xs text-secondary leading-relaxed font-mono">
                                    {aiRationale.justification}
                                </p>
                            </div>
                            
                            <div className="bg-neonRed/5 p-3 rounded border border-neonRed/10">
                                <div className="text-[10px] font-bold text-neonRed uppercase tracking-widest mb-1 flex items-center gap-2">
                                    <Lock size={10} /> Behavioral Correction
                                </div>
                                <p className="text-xs text-secondary leading-relaxed font-mono">
                                    {aiRationale.correction}
                                </p>
                            </div>

                            <div className="bg-neonRed/5 p-3 rounded border border-neonRed/10 flex items-start gap-3">
                                <AlertOctagon size={16} className="text-neonRed mt-0.5 shrink-0" />
                                <div>
                                    <div className="text-[10px] font-bold text-neonRed uppercase tracking-widest mb-1">Risk of Overpressure</div>
                                    <p className="text-xs text-secondary leading-relaxed font-mono">
                                        {aiRationale.risk}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 relative z-10">
                            <button 
                                onClick={handleRejectBrutal}
                                disabled={isLoading}
                                className="flex-1 py-3 text-xs font-bold bg-surfaceHighlight border border-white/10 text-secondary hover:text-white transition-all rounded disabled:opacity-50 hover:bg-white/5"
                            >
                                REJECT & DE-ESCALATE
                            </button>
                            <button 
                                onClick={() => setMode(SystemMode.BRUTAL)}
                                disabled={isLoading}
                                className="flex-1 py-3 text-xs font-bold bg-neonRed text-black hover:bg-red-500 hover:shadow-[0_0_20px_rgba(255,69,58,0.6)] transition-all rounded flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isLoading ? <Loader2 size={12} className="animate-spin"/> : <Lock size={12} />}
                                {isLoading ? 'PROCESSING...' : 'CONFIRM ESCALATION'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ModeController;