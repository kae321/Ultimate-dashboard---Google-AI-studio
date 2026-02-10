import React, { useState } from 'react';
import { MOCK_TASKS } from '../constants';
import { Task } from '../types';
import { AlignLeft, Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, GripVertical, ArrowLeft, ArrowRight } from 'lucide-react';

const CalendarView: React.FC = () => {
    const [view, setView] = useState<'grid' | 'gantt'>('grid');
    const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
    const [dragOverHour, setDragOverHour] = useState<number | null>(null);
    const [dragOverNav, setDragOverNav] = useState<'prev' | 'next' | null>(null);

    const hours = Array.from({ length: 18 }, (_, i) => i + 6); // 6:00 to 23:00

    const isSameDay = (d1: Date, d2: Date) => {
        return d1.getFullYear() === d2.getFullYear() &&
               d1.getMonth() === d2.getMonth() &&
               d1.getDate() === d2.getDate();
    };

    const changeDate = (days: number) => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() + days);
        setCurrentDate(newDate);
    };

    const handleDragStart = (e: React.DragEvent, taskId: string) => {
        setDraggedTaskId(taskId);
        e.dataTransfer.effectAllowed = 'move';
        // Make the drag image transparent or custom if desired, but default is mostly fine
    };

    const handleDragOver = (e: React.DragEvent, hour: number) => {
        e.preventDefault(); 
        e.dataTransfer.dropEffect = 'move';
        setDragOverNav(null);
        if (dragOverHour !== hour) {
            setDragOverHour(hour);
        }
    };

    const handleDragOverNav = (e: React.DragEvent, dir: 'prev' | 'next') => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDragOverHour(null);
        if (dragOverNav !== dir) {
            setDragOverNav(dir);
        }
    };

    const handleDragLeave = () => {
        // Optional: clear state if leaving container
    };

    const handleDrop = (e: React.DragEvent, targetHour: number) => {
        e.preventDefault();
        setDragOverHour(null);
        setDragOverNav(null);

        if (!draggedTaskId) return;

        const task = tasks.find(t => t.id === draggedTaskId);
        if (!task || !task.start || !task.end) return;

        const currentStartHour = parseInt(task.start.split(':')[0]);
        const currentEndHour = parseInt(task.end.split(':')[0]);
        const duration = currentEndHour - currentStartHour;

        const newStartHour = targetHour;
        const newEndHour = targetHour + duration;
        
        if (newEndHour > 24) {
            console.warn('[SYSTEM] Reschedule failed: Task exceeds daily cycle.');
            return;
        }

        const newStart = `${newStartHour.toString().padStart(2, '0')}:00`;
        const newEnd = `${newEndHour.toString().padStart(2, '0')}:00`;

        // Update State
        const updatedTasks = tasks.map(t => 
            t.id === draggedTaskId 
                ? { ...t, start: newStart, end: newEnd, due: currentDate.toISOString() } 
                : t
        );
        
        setTasks(updatedTasks);
        setDraggedTaskId(null);

        // System Log
        console.log(`%c[SYSTEM_LOG] Reschedule Authorized:`, 'color: #2997ff; font-weight: bold;');
        console.log(`Task: ${task.title}`);
        console.log(`Shift: ${task.start} -> ${newStart}`);
        console.log(`Date: ${currentDate.toLocaleDateString()}`);
    };

    const handleDropNav = (e: React.DragEvent, dir: 'prev' | 'next') => {
        e.preventDefault();
        setDragOverHour(null);
        setDragOverNav(null);

        if (!draggedTaskId) return;
        
        const task = tasks.find(t => t.id === draggedTaskId);
        if (!task) return;

        const taskDate = new Date(task.due);
        const newDate = new Date(taskDate);
        newDate.setDate(taskDate.getDate() + (dir === 'next' ? 1 : -1));

        const updatedTasks = tasks.map(t => 
            t.id === draggedTaskId 
                ? { ...t, due: newDate.toISOString() } 
                : t
        );
        
        setTasks(updatedTasks);
        setDraggedTaskId(null);

        console.log(`%c[SYSTEM_LOG] Date Reschedule Authorized:`, 'color: #bf5af2; font-weight: bold;');
        console.log(`Task: ${task.title}`);
        console.log(`Date Shift: ${taskDate.toLocaleDateString()} -> ${newDate.toLocaleDateString()}`);
    };

    const visibleTasks = tasks.filter(t => isSameDay(new Date(t.due), currentDate));

    return (
        <div className="glass-panel p-6 h-full flex flex-col animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-lg font-bold text-white uppercase tracking-widest flex items-center gap-3">
                        {view === 'grid' ? <CalendarIcon size={18} className="text-neonCyan"/> : <AlignLeft size={18} className="text-neonPurple"/>}
                        {view === 'grid' ? 'Daily Operations Grid' : 'Timeline Execution'}
                    </h2>
                    <div className="flex items-center gap-2 mt-1">
                        <div className="text-xs font-mono text-secondary ml-8 flex items-center gap-4 select-none">
                            <div 
                                className={`flex items-center gap-1 cursor-pointer transition-colors p-1 rounded ${dragOverNav === 'prev' ? 'bg-neonPurple/20 text-neonPurple border border-neonPurple' : 'hover:text-white'}`}
                                onClick={() => changeDate(-1)}
                                onDragOver={(e) => handleDragOverNav(e, 'prev')}
                                onDrop={(e) => handleDropNav(e, 'prev')}
                            >
                                <ChevronLeft size={12} /> <span className="text-[10px] uppercase">Prev Day</span>
                            </div>
                            
                            <span className="font-bold text-white min-w-[120px] text-center">{currentDate.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                            
                            <div 
                                className={`flex items-center gap-1 cursor-pointer transition-colors p-1 rounded ${dragOverNav === 'next' ? 'bg-neonPurple/20 text-neonPurple border border-neonPurple' : 'hover:text-white'}`}
                                onClick={() => changeDate(1)}
                                onDragOver={(e) => handleDragOverNav(e, 'next')}
                                onDrop={(e) => handleDropNav(e, 'next')}
                            >
                                <span className="text-[10px] uppercase">Next Day</span> <ChevronRight size={12} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex bg-surfaceHighlight rounded-lg p-1 border border-white/10">
                    <button 
                        onClick={() => setView('grid')}
                        className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${view === 'grid' ? 'bg-white/10 text-white shadow-sm border border-white/5' : 'text-secondary hover:text-white'}`}
                    >
                        Day Grid
                    </button>
                    <button 
                        onClick={() => setView('gantt')}
                        className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${view === 'gantt' ? 'bg-white/10 text-white shadow-sm border border-white/5' : 'text-secondary hover:text-white'}`}
                    >
                        Gantt
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto relative border border-white/5 bg-black/40 rounded-xl shadow-inner scrollbar-hide">
                {view === 'grid' ? (
                    <>
                        {/* Time Grid */}
                        {hours.map(h => (
                            <div 
                                key={h} 
                                className={`flex border-b border-white/5 h-24 group transition-colors relative ${dragOverHour === h ? 'bg-neonCyan/5' : 'hover:bg-white/5'}`}
                                onDragOver={(e) => handleDragOver(e, h)}
                                onDragLeave={handleDragLeave}
                                onDrop={(e) => handleDrop(e, h)}
                            >
                                <div className="w-16 flex-shrink-0 text-right pr-4 py-2 text-[10px] font-mono text-secondary border-r border-white/5 select-none">
                                    {h}:00
                                </div>
                                <div className="flex-1 relative p-1 h-full">
                                    {/* Render Tasks that fall in this hour */}
                                    {visibleTasks.filter(t => parseInt(t.start?.split(':')[0] || '0') === h).map(t => (
                                        <div 
                                            key={t.id} 
                                            draggable
                                            onDragStart={(e) => handleDragStart(e, t.id)}
                                            className={`absolute top-1 left-1 right-2 bottom-1 rounded-lg p-3 border-l-4 shadow-lg backdrop-blur-md transition-all hover:scale-[1.01] hover:shadow-xl cursor-grab active:cursor-grabbing z-10
                                            ${t.status === 'completed' ? 'bg-neonGreen/5 border-neonGreen text-neonGreen' : 
                                              t.status === 'overdue' ? 'bg-neonRed/5 border-neonRed text-neonRed' : 
                                              'bg-neonCyan/5 border-neonCyan text-white'}`}
                                        >
                                            <div className="flex justify-between items-start pointer-events-none">
                                                <div>
                                                    <span className="text-xs font-bold tracking-wide flex items-center gap-2">
                                                        {t.title}
                                                    </span>
                                                    <div className="text-[9px] opacity-60 uppercase mt-1 tracking-wider font-mono flex items-center gap-1">
                                                        <div className={`w-1.5 h-1.5 rounded-full ${t.status === 'completed' ? 'bg-neonGreen' : t.status === 'overdue' ? 'bg-neonRed' : 'bg-neonCyan'}`}></div>
                                                        {t.impact} IMPACT PROTOCOL
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-1">
                                                    <GripVertical size={14} className="text-white/20" />
                                                    <span className="text-[10px] font-mono opacity-80 bg-black/40 px-2 py-0.5 rounded border border-white/5">{t.start} - {t.end}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {/* Hour Highlight Guide (only visible on drag over) */}
                                    {dragOverHour === h && (
                                        <div className="absolute inset-0 border-2 border-dashed border-neonCyan/30 rounded-lg pointer-events-none flex items-center justify-center bg-black/20">
                                            <span className="text-xs font-mono text-neonCyan uppercase tracking-widest bg-black/80 px-2 py-1 rounded border border-neonCyan/20">Reschedule to {h}:00</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        
                        {/* Current Time Line (Only show if today) */}
                        {isSameDay(currentDate, new Date()) && (
                            <div className="absolute left-16 right-0 top-[30%] h-px bg-neonRed z-20 opacity-70 shadow-[0_0_10px_rgba(255,69,58,0.8)] pointer-events-none">
                                <div className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-neonRed animate-pulse"></div>
                                <div className="absolute left-2 -top-3 text-[9px] font-mono text-neonRed bg-black/80 px-1 rounded border border-neonRed/30">CURRENT TIME</div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="p-8">
                        <div className="flex border-b border-white/10 pb-4 mb-6">
                            <div className="w-1/4 text-xs font-mono text-secondary uppercase tracking-wider">Task Sequence</div>
                            <div className="flex-1 flex justify-between text-xs font-mono text-secondary px-4">
                                <span>06:00</span><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span>
                            </div>
                        </div>
                        {visibleTasks.length === 0 ? (
                            <div className="text-center text-secondary text-xs py-12 font-mono">NO TASKS SCHEDULED FOR THIS DATE</div>
                        ) : (
                            visibleTasks.map((t, idx) => (
                                <div key={t.id} className="flex items-center mb-8 group hover:bg-white/5 p-2 -mx-2 rounded-lg transition-colors">
                                    <div className="w-1/4 pr-4">
                                        <div className="text-sm font-medium text-white group-hover:text-neonCyan transition-colors truncate">{t.title}</div>
                                        <div className="text-[10px] text-secondary font-mono">{t.start} - {t.end}</div>
                                    </div>
                                    <div className="flex-1 h-8 bg-white/5 rounded-full relative overflow-hidden">
                                        {/* Mock Gantt Bar Position */}
                                        <div 
                                            className={`absolute top-1.5 bottom-1.5 rounded-full shadow-lg transition-all hover:brightness-110 cursor-pointer ${t.status === 'completed' ? 'bg-neonGreen' : t.status === 'overdue' ? 'bg-neonRed' : 'bg-neonCyan'}`}
                                            style={{ 
                                                left: `${(idx * 15) + 5}%`, 
                                                width: `${20 + (idx * 5)}%`,
                                                opacity: 0.8
                                            }}
                                        >
                                            <div className="w-full h-full bg-gradient-to-b from-white/20 to-transparent"></div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
            
            <div className="mt-4 flex justify-between items-center text-[10px] text-secondary font-mono">
                <div className="flex gap-4">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-neonGreen"></div> COMPLETED</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-neonCyan"></div> SCHEDULED</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-neonRed"></div> OVERDUE</span>
                </div>
                <div>
                     SYSTEM TIP: DRAG TASK TO "NEXT DAY" ARROW TO RESCHEDULE
                </div>
            </div>
        </div>
    );
};

export default CalendarView;