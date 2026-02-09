import React from 'react';
import { SystemMode, SystemState } from '../types';
import { NAVIGATION_ITEMS } from '../constants';
import { 
  Terminal, ShieldAlert, Activity, Settings, LayoutDashboard, 
  Briefcase, DollarSign, Zap, Calendar, BookOpen, FolderKanban 
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (id: string) => void;
  systemState: SystemState;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, systemState }) => {
  
  const getIcon = (id: string) => {
    switch(id) {
      case 'overview': return <LayoutDashboard size={18} />;
      case 'finance': return <DollarSign size={18} />;
      case 'habits': return <Activity size={18} />;
      case 'startup': return <Zap size={18} />;
      case 'work': return <Briefcase size={18} />;
      case 'projects': return <FolderKanban size={18} />;
      case 'calendar': return <Calendar size={18} />;
      case 'learning': return <BookOpen size={18} />;
      case 'settings': return <Settings size={18} />;
      default: return <Terminal size={18} />;
    }
  };

  const isBrutal = systemState.mode === SystemMode.BRUTAL;

  return (
    <div className={`flex h-screen w-full bg-background text-secondary overflow-hidden font-sans relative selection:bg-neonCyan/30 selection:text-white`}>
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-neonCyan/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-neonPurple/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

      {/* Sidebar */}
      <aside className={`w-64 border-r border-white/5 glass-panel flex flex-col justify-between z-20 ${isBrutal ? 'border-r-neonRed/30' : ''}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-white/5">
            <h1 className="text-xl font-bold tracking-tighter text-primary flex items-center gap-2 neon-text">
              <Terminal className={isBrutal ? "text-neonRed" : "text-neonCyan"} size={20} />
              LIFE_OS
            </h1>
            <div className="mt-3 text-[10px] font-mono text-secondary flex items-center gap-2 px-2 py-1 bg-white/5 rounded-md border border-white/5">
              <div className={`w-1.5 h-1.5 rounded-full ${systemState.mode === SystemMode.LIVE ? 'bg-neonGreen shadow-[0_0_8px_rgba(48,209,88,0.8)]' : systemState.mode === SystemMode.BRUTAL ? 'bg-neonRed animate-pulse shadow-[0_0_8px_rgba(255,69,58,0.8)]' : 'bg-neonOrange'}`}></div>
              <span className="opacity-80 tracking-wide">STATUS: {systemState.mode}</span>
            </div>
          </div>
          
          <nav className="p-3 space-y-1 overflow-y-auto flex-1">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-medium transition-all duration-200 rounded-lg group ${
                  activeTab === item.id
                    ? `text-white bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] border border-white/10`
                    : 'text-secondary hover:text-primary hover:bg-white/5 border border-transparent'
                }`}
              >
                <span className={`transition-colors ${activeTab === item.id ? 'text-neonCyan' : 'text-secondary group-hover:text-primary'}`}>
                    {getIcon(item.id)}
                </span>
                <span className={activeTab === item.id ? "tracking-wide" : ""}>{item.label}</span>
                {activeTab === item.id && <div className="ml-auto w-1 h-1 rounded-full bg-neonCyan shadow-[0_0_5px_#2997ff]"></div>}
              </button>
            ))}
          </nav>

          {/* System Health Footer */}
          <div className="p-4 border-t border-white/5 bg-black/20 backdrop-blur-md">
            <div className="flex justify-between items-center mb-2">
                <div className="text-[10px] font-mono text-secondary uppercase tracking-widest">Stability</div>
                <ShieldAlert size={14} className={systemState.distressLevel > 1 ? 'text-neonRed animate-pulse' : 'text-neonGreen'} />
            </div>
            <div className="w-full bg-surfaceHighlight h-1 mt-1 rounded-full overflow-hidden">
                <div 
                className={`h-full transition-all duration-500 ${systemState.distressLevel >= 3 ? 'bg-neonRed shadow-[0_0_10px_#ff453a]' : 'bg-neonGreen'}`} 
                style={{ width: `${(systemState.distressLevel / 4) * 100}%` }}
                ></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative z-10">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 backdrop-blur-sm bg-black/20">
          <div className="font-mono text-xs text-neonRed flex items-center gap-3 px-3 py-1.5 rounded bg-neonRed/10 border border-neonRed/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neonRed opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neonRed"></span>
            </span>
            T-MINUS: 04:23:11
          </div>
          <div className="font-mono text-xs text-secondary flex items-center gap-3">
             <span className="px-3 py-1.5 bg-surface rounded border border-white/10 shadow-sm">Q3-2024</span>
             <span className="px-3 py-1.5 bg-surface rounded border border-white/10 shadow-sm">WEEK 38</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;