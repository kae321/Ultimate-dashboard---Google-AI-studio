import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Folder, CheckCircle, Clock, AlertCircle, Share2, Layers, X, Calendar, Move, RotateCw, Activity, Download, Target, Repeat, Zap, ArrowRight, MousePointer2, LayoutTemplate, Network, GitBranch } from 'lucide-react';

// Types for the graph
type NodeType = 'goal' | 'project' | 'habit';
interface Node {
    id: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
    label: string;
    type: NodeType;
    radius: number;
}

interface Link {
    source: string;
    target: string;
}

const NODE_COLORS: Record<NodeType, string> = {
    goal: '#2997ff',    // neonCyan
    project: '#bf5af2', // neonPurple
    habit: '#30d158',   // neonGreen
};

const NODE_ICONS: Record<NodeType, React.ElementType> = {
    goal: Target,
    project: Folder,
    habit: Repeat
};

const INITIAL_NODES: Node[] = [
    { id: 'vision', x: 400, y: 100, vx: 0, vy: 0, label: 'VISION: TITAN', type: 'goal', radius: 40 },
    { id: 'goal_fin', x: 250, y: 150, vx: 0, vy: 0, label: '$10M ARR', type: 'goal', radius: 30 },
    { id: 'goal_bio', x: 550, y: 150, vx: 0, vy: 0, label: 'Bio-Age < 25', type: 'goal', radius: 30 },
    { id: 'proj_alpha', x: 150, y: 250, vx: 0, vy: 0, label: 'Product V2', type: 'project', radius: 24 },
    { id: 'proj_team', x: 350, y: 250, vx: 0, vy: 0, label: 'Core Team', type: 'project', radius: 24 },
    { id: 'proj_sleep', x: 500, y: 250, vx: 0, vy: 0, label: 'Sleep Stack', type: 'project', radius: 24 },
    { id: 'proj_meta', x: 650, y: 250, vx: 0, vy: 0, label: 'Metabolic', type: 'project', radius: 24 },
    { id: 'habit_deep', x: 100, y: 350, vx: 0, vy: 0, label: 'Deep Work', type: 'habit', radius: 20 },
    { id: 'habit_audit', x: 250, y: 350, vx: 0, vy: 0, label: 'Fin Audit', type: 'habit', radius: 20 },
    { id: 'habit_lift', x: 600, y: 350, vx: 0, vy: 0, label: 'Heavy Lifts', type: 'habit', radius: 20 },
];

const INITIAL_LINKS: Link[] = [
    { source: 'goal_fin', target: 'vision' },
    { source: 'goal_bio', target: 'vision' },
    { source: 'proj_alpha', target: 'goal_fin' },
    { source: 'proj_team', target: 'goal_fin' },
    { source: 'proj_sleep', target: 'goal_bio' },
    { source: 'proj_meta', target: 'goal_bio' },
    { source: 'habit_deep', target: 'proj_alpha' },
    { source: 'habit_audit', target: 'goal_fin' },
    { source: 'habit_lift', target: 'proj_meta' },
    { source: 'proj_sleep', target: 'habit_deep' },
];

// --- Sub-components ---

const GraphLink = React.memo(({ sourceNode, targetNode, opacity, isHighlighted, layoutMode }: { sourceNode: Node, targetNode: Node, opacity: number, isHighlighted: boolean, layoutMode: string }) => {
    const color = NODE_COLORS[targetNode.type];
    
    // Calculate Path
    let d = '';
    if (layoutMode === 'structured') {
        // Bezier curve for hierarchical look
        const deltaY = targetNode.y - sourceNode.y;
        const c1x = sourceNode.x;
        const c1y = sourceNode.y + (Math.abs(deltaY) * 0.5);
        const c2x = targetNode.x;
        const c2y = targetNode.y - (Math.abs(deltaY) * 0.5);
        d = `M ${sourceNode.x} ${sourceNode.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${targetNode.x} ${targetNode.y}`;
    } else {
        // Straight line for organic
        d = `M ${sourceNode.x} ${sourceNode.y} L ${targetNode.x} ${targetNode.y}`;
    }

    const pathId = `link-path-${sourceNode.id}-${targetNode.id}`;

    return (
        <g>
            <path 
                id={pathId}
                d={d}
                stroke={isHighlighted ? color : '#52525b'} 
                strokeWidth={isHighlighted ? 2 : 1}
                strokeOpacity={opacity}
                fill="none"
                markerEnd={`url(#arrowHead-${isHighlighted ? targetNode.type : 'default'})`}
                style={{ transition: 'stroke-opacity 0.3s, stroke-width 0.3s, stroke 0.3s' }}
            />
            {/* Animated Flow Particle for Highlighted Links */}
            {isHighlighted && (
                 <circle r="3" fill={color}>
                    <animateMotion dur={layoutMode === 'structured' ? "1.5s" : "1s"} repeatCount="indefinite">
                         <mpath href={`#${pathId}`} />
                    </animateMotion>
                 </circle>
            )}
        </g>
    );
});

const GraphNode = React.memo(({ node, opacity, isHovered, isDimmed, onMouseDown, onMouseEnter, onMouseLeave }: { 
    node: Node, 
    opacity: number, 
    isHovered: boolean,
    isDimmed: boolean,
    onMouseDown: (e: React.MouseEvent, id: string) => void,
    onMouseEnter: (id: string) => void,
    onMouseLeave: () => void
}) => {
    const color = NODE_COLORS[node.type];
    const Icon = NODE_ICONS[node.type];
    
    return (
        <g 
            transform={`translate(${node.x},${node.y})`} 
            onMouseDown={(e) => onMouseDown(e, node.id)}
            onMouseEnter={() => onMouseEnter(node.id)}
            onMouseLeave={onMouseLeave}
            className={`cursor-grab active:cursor-grabbing transition-opacity duration-300`}
            style={{ opacity }}
        >
            {/* Hover Glow */}
            <circle 
                r={node.radius + (isHovered ? 12 : 0)} 
                fill={color} 
                fillOpacity={isHovered ? 0.2 : 0} 
                className="transition-all duration-300" 
                filter="url(#glow)"
            />
            
            {/* Node Body */}
            <circle 
                r={node.radius} 
                fill={isDimmed ? '#18181b' : '#1c1c1e'} // Darker if dimmed
                stroke={color} 
                strokeWidth={isHovered ? 3 : (isDimmed ? 1 : 2)}
                className="transition-all duration-300"
            />
            
            {/* Icon */}
            <foreignObject x={-node.radius/2} y={-node.radius/2} width={node.radius} height={node.radius} className="pointer-events-none">
                <div className="w-full h-full flex items-center justify-center">
                    <Icon size={node.radius * 0.6} color={isDimmed ? '#52525b' : color} className="transition-colors duration-300" />
                </div>
            </foreignObject>

            {/* Label */}
            <text 
                dy={node.radius + 16} 
                textAnchor="middle" 
                fill={isHovered ? "#fff" : (isDimmed ? "#52525b" : "#a1a1aa")} 
                fontSize={node.type === 'goal' ? 11 : 10} 
                fontWeight={node.type === 'goal' ? "bold" : "normal"}
                fontFamily="monospace"
                className="pointer-events-none select-none transition-colors duration-300"
                style={{
                    textShadow: isHovered ? `0 0 10px ${color}` : 'none',
                    letterSpacing: '0.05em'
                }}
            >
                {node.label}
            </text>
        </g>
    );
});

// --- Main Graph Component ---

const DependencyGraph: React.FC = () => {
    const svgRef = useRef<SVGSVGElement>(null);
    const animationRef = useRef<number>(0);
    const [isSimulating, setIsSimulating] = useState(true);
    const [layoutMode, setLayoutMode] = useState<'organic' | 'structured'>('structured');
    
    // Physics State in Ref for high-performance updates
    const nodesRef = useRef<Node[]>(JSON.parse(JSON.stringify(INITIAL_NODES))); 
    const [nodes, setNodes] = useState<Node[]>(nodesRef.current); // React State for rendering
    
    const draggingIdRef = useRef<string | null>(null);
    const [draggingId, setDraggingId] = useState<string | null>(null);
    
    const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

    // Physics Constants - Tuned for realistic drag
    const PHYSICS = {
        REPULSION: 3000,
        SPRING_LENGTH: 120,
        SPRING_STRENGTH: 0.1, // Increased stiffness for better "pull" feel
        DAMPING: 0.85,
        CENTER_PULL: 0.02,
        MAX_VELOCITY: 15
    };

    // Helper: Trace dependencies (Upstream & Downstream)
    const dependencyChain = useMemo(() => {
        if (!hoveredNodeId) return new Set<string>();

        const chain = new Set<string>([hoveredNodeId]);
        
        // Trace Upstream (targets of hovered source)
        const queueUp = [hoveredNodeId];
        while(queueUp.length) {
            const curr = queueUp.shift()!;
            INITIAL_LINKS.forEach(l => {
                if(l.source === curr && !chain.has(l.target)) {
                    chain.add(l.target);
                    queueUp.push(l.target);
                }
            });
        }

        // Trace Downstream (sources pointing to hovered target)
        const queueDown = [hoveredNodeId];
        while(queueDown.length) {
            const curr = queueDown.shift()!;
            INITIAL_LINKS.forEach(l => {
                if(l.target === curr && !chain.has(l.source)) {
                    chain.add(l.source);
                    queueDown.push(l.source);
                }
            });
        }
        
        return chain;
    }, [hoveredNodeId]);

    // Optimize link lookup by creating a map of nodes each render
    const nodeMap = useMemo(() => {
        return nodes.reduce((acc, node) => {
            acc[node.id] = node;
            return acc;
        }, {} as Record<string, Node>);
    }, [nodes]);

    // Simulation Loop
    useEffect(() => {
        // Run simulation if active OR if dragging
        if (!isSimulating && !draggingId) {
            cancelAnimationFrame(animationRef.current);
            return;
        }

        const tick = () => {
            const currentNodes = nodesRef.current;
            
            // 1. Calculate Forces
            for (let i = 0; i < currentNodes.length; i++) {
                const node = currentNodes[i];
                if (node.id === draggingIdRef.current) continue;

                let fx = 0;
                let fy = 0;

                // Repulsion
                for (let j = 0; j < currentNodes.length; j++) {
                    if (i === j) continue;
                    const other = currentNodes[j];
                    const dx = node.x - other.x;
                    const dy = node.y - other.y;
                    const distSq = dx * dx + dy * dy;
                    const dist = Math.sqrt(distSq) || 0.1;
                    
                    if (dist < 600) {
                        const force = PHYSICS.REPULSION / distSq;
                        fx += (dx / dist) * force;
                        fy += (dy / dist) * force;
                    }
                }

                // Attraction
                INITIAL_LINKS.forEach(link => {
                    let otherNode: Node | undefined;
                    if (link.source === node.id) otherNode = currentNodes.find(n => n.id === link.target);
                    if (link.target === node.id) otherNode = currentNodes.find(n => n.id === link.source);
                    
                    if (otherNode) {
                        const dx = node.x - otherNode.x;
                        const dy = node.y - otherNode.y;
                        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                        const displacement = dist - PHYSICS.SPRING_LENGTH;
                        const force = displacement * PHYSICS.SPRING_STRENGTH;
                        
                        fx -= (dx / dist) * force;
                        fy -= (dy / dist) * force;
                    }
                });

                // Layout Specific Forces
                if (layoutMode === 'structured') {
                    // Hierarchical Layers: Goals Top, Projects Middle, Habits Bottom
                    let targetY = 250;
                    if (node.type === 'goal') targetY = 100;
                    else if (node.type === 'project') targetY = 250;
                    else if (node.type === 'habit') targetY = 400;

                    // Strong pull to target layer Y
                    fy += (targetY - node.y) * 0.08;
                    
                    // Weak pull to center X to keep tree balanced
                    fx += (400 - node.x) * 0.005;
                } else {
                    // Organic Center Pull
                    const cx = 400; 
                    const cy = 250;
                    fx += (cx - node.x) * PHYSICS.CENTER_PULL;
                    fy += (cy - node.y) * PHYSICS.CENTER_PULL;
                }

                // Apply Force
                node.vx = (node.vx + fx) * PHYSICS.DAMPING;
                node.vy = (node.vy + fy) * PHYSICS.DAMPING;
                
                // Cap Velocity
                const speed = Math.sqrt(node.vx*node.vx + node.vy*node.vy);
                if (speed > PHYSICS.MAX_VELOCITY) {
                    node.vx = (node.vx / speed) * PHYSICS.MAX_VELOCITY;
                    node.vy = (node.vy / speed) * PHYSICS.MAX_VELOCITY;
                }
            }

            // 2. Update Positions
            for (let i = 0; i < currentNodes.length; i++) {
                const node = currentNodes[i];
                if (node.id === draggingIdRef.current) continue;

                node.x += node.vx;
                node.y += node.vy;

                // Boundaries
                const width = 800;
                const height = 500;
                const padding = node.radius + 15;
                
                if (node.x < padding) { node.x = padding; node.vx *= -0.5; }
                if (node.x > width - padding) { node.x = width - padding; node.vx *= -0.5; }
                if (node.y < padding) { node.y = padding; node.vy *= -0.5; }
                if (node.y > height - padding) { node.y = height - padding; node.vy *= -0.5; }
            }
            
            setNodes([...currentNodes]);
            animationRef.current = requestAnimationFrame(tick);
        };

        animationRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(animationRef.current);
    }, [isSimulating, draggingId, layoutMode]);

    // Handlers
    const handleMouseDown = useCallback((e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        e.preventDefault(); 
        draggingIdRef.current = id;
        setDraggingId(id);
    }, []);

    const handleMouseUp = useCallback(() => {
        draggingIdRef.current = null;
        setDraggingId(null);
    }, []);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (draggingIdRef.current && svgRef.current) {
             const CTM = svgRef.current.getScreenCTM();
             if (CTM) {
                 const x = (e.clientX - CTM.e) / CTM.a;
                 const y = (e.clientY - CTM.f) / CTM.d;
                 
                 const node = nodesRef.current.find(n => n.id === draggingIdRef.current);
                 if (node) {
                     node.x = x;
                     node.y = y;
                     node.vx = 0;
                     node.vy = 0;
                 }
             }
        }
    }, []);

    return (
        <div className="col-span-2 glass-panel p-0 flex flex-col relative overflow-hidden h-full">
             {/* Header Controls */}
             <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none z-10">
                <h3 className="text-xs font-mono text-secondary uppercase tracking-widest flex items-center gap-2 bg-black/60 backdrop-blur px-3 py-1.5 rounded border border-white/10 shadow-lg">
                    <Share2 size={14} className="text-neonCyan"/> Interdependency Graph
                </h3>
                <div className="flex gap-2 pointer-events-auto">
                    {/* Layout Toggle */}
                    <div className="flex bg-black/60 backdrop-blur rounded border border-white/10 p-0.5">
                        <button 
                            onClick={() => setLayoutMode('structured')}
                            className={`flex items-center gap-1.5 text-[9px] px-2 py-1 rounded transition-all ${layoutMode === 'structured' ? 'bg-white/10 text-white' : 'text-secondary hover:text-white'}`}
                        >
                            <LayoutTemplate size={10} /> TREE
                        </button>
                        <button 
                            onClick={() => setLayoutMode('organic')}
                            className={`flex items-center gap-1.5 text-[9px] px-2 py-1 rounded transition-all ${layoutMode === 'organic' ? 'bg-white/10 text-white' : 'text-secondary hover:text-white'}`}
                        >
                            <Network size={10} /> FORCE
                        </button>
                    </div>

                    <button 
                        onClick={() => setIsSimulating(!isSimulating)}
                        className={`flex items-center gap-1.5 text-[9px] px-2 py-1 rounded border backdrop-blur transition-all ${isSimulating ? 'bg-neonGreen/10 border-neonGreen text-neonGreen' : 'bg-black/60 border-white/10 text-secondary hover:text-white'}`}
                    >
                        <Activity size={10} className={isSimulating ? "animate-pulse" : ""} /> {isSimulating ? 'LIVE' : 'PAUSED'}
                    </button>
                </div>
            </div>

            <div 
                className={`w-full h-full bg-black/40 relative transition-cursor duration-200 ${draggingId ? 'cursor-grabbing' : 'cursor-default'}`}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                {/* Grid */}
                <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>

                <svg ref={svgRef} className="w-full h-full" viewBox="0 0 800 500">
                    <defs>
                        {/* Define Markers for arrows */}
                        <marker id="arrowHead-default" markerWidth="8" markerHeight="8" refX="28" refY="4" orient="auto" markerUnits="strokeWidth">
                            <path d="M0,0 L0,8 L8,4 z" fill="#52525b" />
                        </marker>
                        <marker id="arrowHead-goal" markerWidth="8" markerHeight="8" refX="28" refY="4" orient="auto" markerUnits="strokeWidth">
                            <path d="M0,0 L0,8 L8,4 z" fill={NODE_COLORS.goal} />
                        </marker>
                        <marker id="arrowHead-project" markerWidth="8" markerHeight="8" refX="28" refY="4" orient="auto" markerUnits="strokeWidth">
                            <path d="M0,0 L0,8 L8,4 z" fill={NODE_COLORS.project} />
                        </marker>
                        <marker id="arrowHead-habit" markerWidth="8" markerHeight="8" refX="28" refY="4" orient="auto" markerUnits="strokeWidth">
                            <path d="M0,0 L0,8 L8,4 z" fill={NODE_COLORS.habit} />
                        </marker>

                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Render Links */}
                    <g>
                        {INITIAL_LINKS.map((link) => {
                            const source = nodeMap[link.source];
                            const target = nodeMap[link.target];
                            if (!source || !target) return null;
                            
                            // Highlight logic
                            const isPartOfChain = dependencyChain.has(link.source) && dependencyChain.has(link.target);
                            const isDimmed = hoveredNodeId !== null && !isPartOfChain;
                            const isHighlighted = hoveredNodeId !== null && isPartOfChain;

                            return (
                                <GraphLink 
                                    key={`${link.source}-${link.target}`} 
                                    sourceNode={source} 
                                    targetNode={target} 
                                    opacity={isDimmed ? 0.05 : 0.6}
                                    isHighlighted={isHighlighted}
                                    layoutMode={layoutMode}
                                />
                            );
                        })}
                    </g>

                    {/* Render Nodes */}
                    {nodes.map(node => {
                         const isPartOfChain = dependencyChain.has(node.id);
                         const isDimmed = hoveredNodeId !== null && !isPartOfChain;
                         const isHovered = hoveredNodeId === node.id;

                         return (
                            <GraphNode 
                                key={node.id} 
                                node={node} 
                                isHovered={isHovered}
                                isDimmed={isDimmed}
                                opacity={1}
                                onMouseDown={handleMouseDown}
                                onMouseEnter={setHoveredNodeId}
                                onMouseLeave={() => setHoveredNodeId(null)}
                            />
                         );
                    })}
                </svg>
                
                <div className="absolute bottom-4 right-4 text-[9px] text-secondary/50 font-mono pointer-events-none flex items-center gap-1">
                    <Move size={10} /> DRAG NODES TO REORGANIZE
                </div>
            </div>
        </div>
    );
};

// --- Main Panel Component ---

const ProjectsPanel: React.FC = () => {
    const [showCompleted, setShowCompleted] = useState(false);

    const completedTasks = [
        { id: 1, title: 'Q3 Financial Model Finalization', project: 'Finance Ops', date: '2023-10-15', impact: 'High' },
        { id: 2, title: 'Deep Work Protocol v2', project: 'LifeOS', date: '2023-10-14', impact: 'Medium' },
        { id: 3, title: 'Server Migration to AWS', project: 'Tech Infra', date: '2023-10-12', impact: 'High' },
        { id: 4, title: 'Hiring Pipeline Review', project: 'Team Growth', date: '2023-10-10', impact: 'Low' },
        { id: 5, title: 'Competitor Analysis Deck', project: 'Strategy', date: '2023-10-08', impact: 'Medium' },
        { id: 6, title: 'Client Alpha Onboarding', project: 'Sales', date: '2023-10-05', impact: 'High' },
    ];

    return (
        <div className="space-y-6 animate-in zoom-in-95 duration-300">
            {/* Modal for Completed Tasks */}
            {showCompleted && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-8 animate-in fade-in duration-200" onClick={() => setShowCompleted(false)}>
                    <div className="bg-surface border border-white/10 w-full max-w-2xl max-h-[600px] glass-panel flex flex-col shadow-2xl relative" onClick={e => e.stopPropagation()}>
                        <div className="absolute top-0 left-0 w-full h-1 bg-neonGreen shadow-[0_0_10px_#30d158]"></div>
                        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2 uppercase tracking-widest">
                                <CheckCircle className="text-neonGreen" size={20} />
                                Completed Task Archive
                            </h3>
                            <div className="flex items-center gap-2">
                                <button title="Export Report" className="p-2 text-secondary hover:text-white transition-colors hover:bg-white/10 rounded">
                                    <Download size={18} />
                                </button>
                                <button onClick={() => setShowCompleted(false)} className="p-2 text-secondary hover:text-white transition-colors hover:bg-white/10 rounded">
                                    <X size={20} />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                            {completedTasks.map(task => (
                                <div key={task.id} className="p-4 rounded bg-black/20 border border-white/5 flex items-center justify-between group hover:bg-white/5 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-5 h-5 rounded-full border border-neonGreen flex items-center justify-center bg-neonGreen/10">
                                            <CheckCircle size={12} className="text-neonGreen" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-white group-hover:text-neonGreen transition-colors">{task.title}</div>
                                            <div className="flex gap-2 mt-1">
                                                <div className="text-[10px] text-secondary font-mono bg-white/5 px-2 py-0.5 rounded inline-block">{task.project}</div>
                                                <div className={`text-[10px] font-mono px-2 py-0.5 rounded inline-block border ${
                                                    task.impact === 'High' ? 'border-neonPurple/30 text-neonPurple bg-neonPurple/5' : 
                                                    task.impact === 'Medium' ? 'border-neonCyan/30 text-neonCyan bg-neonCyan/5' : 
                                                    'border-white/10 text-secondary'
                                                }`}>
                                                    {task.impact}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-[10px] font-mono text-secondary flex items-center gap-1 opacity-60">
                                        <Calendar size={12} /> {task.date}
                                    </div>
                                </div>
                            ))}
                            <div className="p-4 text-center text-xs text-secondary italic opacity-50">
                                +79 older tasks archived
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Header Stats */}
            <div className="grid grid-cols-5 gap-4">
                <div className="glass-card p-4 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity"></div>
                    <div className="text-xs text-secondary uppercase tracking-widest mb-1">Active Projects</div>
                    <div className="text-3xl font-mono font-bold text-white neon-text">8</div>
                </div>
                <div className="glass-card p-4 flex flex-col items-center justify-center">
                    <div className="text-xs text-secondary uppercase tracking-widest mb-1">Total Tasks</div>
                    <div className="text-3xl font-mono font-bold text-primary">142</div>
                </div>
                <div className="glass-card p-4 flex flex-col items-center justify-center border-b-2 border-neonOrange bg-neonOrange/5">
                    <div className="text-xs text-neonOrange uppercase tracking-widest flex items-center gap-2 mb-1">
                         <Clock size={12} /> Pending
                    </div>
                    <div className="text-3xl font-mono font-bold text-neonOrange">45</div>
                </div>
                <div className="glass-card p-4 flex flex-col items-center justify-center border-b-2 border-neonRed bg-neonRed/5">
                    <div className="text-xs text-neonRed uppercase tracking-widest flex items-center gap-2 mb-1">
                        <AlertCircle size={12} /> Overdue
                    </div>
                    <div className="text-3xl font-mono font-bold text-neonRed neon-red-text">12</div>
                </div>
                {/* Completed Task Tab */}
                <div onClick={() => setShowCompleted(true)} className="glass-card p-4 flex flex-col items-center justify-center border-b-2 border-neonGreen bg-neonGreen/5 relative group cursor-pointer hover:bg-neonGreen/10 transition-colors">
                    <div className="text-xs text-neonGreen uppercase tracking-widest flex items-center gap-2 mb-1">
                        <CheckCircle size={12} /> Completed
                    </div>
                    <div className="text-3xl font-mono font-bold text-neonGreen neon-green-text">85</div>
                    <div className="absolute top-2 right-2 w-2 h-2 bg-neonGreen rounded-full animate-ping"></div>
                </div>
            </div>

            {/* Dependency Graph & List */}
            <div className="grid grid-cols-3 gap-6 h-[550px]">
                
                {/* ISOLATED GRAPH COMPONENT */}
                <DependencyGraph />
                
                <div className="col-span-1 glass-panel p-0 overflow-hidden flex flex-col">
                    <div className="p-4 bg-white/5 border-b border-white/10 font-mono text-xs font-bold text-primary flex justify-between items-center">
                        <span className="flex items-center gap-2"><Layers size={14}/> PROJECT QUEUE</span>
                        <span className="text-[9px] text-secondary bg-black/40 px-2 py-1 rounded border border-white/5">Priority Sort</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-3 space-y-3">
                        {[1,2,3,4,5,6].map(i => (
                            <div key={i} className="p-3 rounded-lg border border-white/5 bg-black/20 hover:bg-white/5 hover:border-neonCyan/30 transition-all cursor-pointer group relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neonCyan to-transparent opacity-50"></div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-bold text-white group-hover:text-neonCyan transition-colors">Project Alpha-{i}</span>
                                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-secondary border border-white/5">In Progress</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 bg-surface h-1.5 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-neonCyan to-neonPurple shadow-[0_0_5px_rgba(41,151,255,0.5)]" style={{ width: `${Math.random() * 80 + 20}%` }}></div>
                                    </div>
                                    <span className="text-[9px] font-mono text-secondary w-8 text-right">{(Math.random() * 80 + 20).toFixed(0)}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectsPanel;