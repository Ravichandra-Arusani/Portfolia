"use client";

import { useState, useEffect, useRef } from "react";
import { ReactFlow, Background, BackgroundVariant, NodeProps, Node, Edge } from "@xyflow/react";
import '@xyflow/react/dist/style.css';
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useHud } from "@/components/HudProvider";
import * as LucideIcons from "lucide-react";

declare global {
  interface Window {
    _hasInteracted?: boolean;
    _audioCtx?: AudioContext;
  }
}

const IconComponent = ({ name, className }: { name: string, className?: string }) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon className={className} size={14} /> : null;
};

const TacticalNode = ({ data, selected }: NodeProps) => {
  const isHome = data.isHome as boolean;
  const statusPipColor = "#00aa60";
  const borderColor = isHome ? "rgba(138,106,32,0.8)" : "rgba(0,180,100,0.22)";
  const borderActiveColor = isHome ? "rgba(180,140,50,0.8)" : "rgba(0,220,120,0.55)";
  const currentBorder = selected ? borderActiveColor : borderColor;
  const bg = selected ? "rgba(0,40,20,0.95)" : "rgba(5,15,10,0.92)";
  const labelColor = selected ? "#c8e8d0" : "#8ab8a0";
  const shadow = selected ? "0 0 14px rgba(0,200,100,0.12)" : "none";
  const staggerDelay = (data.staggerDelay as number) || 0;

  const handleMouseEnter = () => {
    if (typeof window === 'undefined' || !window._hasInteracted) return;
    if (!window._audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) window._audioCtx = new AudioContextClass();
    }
    const ctx = window._audioCtx;
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.03);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: staggerDelay, duration: 0.5, ease: "easeOut" }}
      className={`relative px-4 py-2 flex flex-col items-center justify-center transition-all duration-300 ${selected ? 'scale-105' : 'scale-100'} cursor-pointer`}
      style={{
        backgroundColor: bg,
        border: `1px solid ${currentBorder}`,
        boxShadow: shadow,
        width: 140,
        height: 70
      }}
      onMouseEnter={handleMouseEnter}
    >
      {/* Corner Brackets */}
      <span className="absolute top-0 left-0 -mt-[1px] -ml-[1px] text-[#8a6a20] text-[10px] leading-none">┌</span>
      <span className="absolute bottom-0 right-0 -mb-[1px] -mr-[1px] text-[#8a6a20] text-[10px] leading-none">┘</span>

      {/* Status Pip */}
      <div 
        className="absolute top-1 right-1 w-1 h-1 rounded-full animate-pulse"
        style={{ backgroundColor: statusPipColor, boxShadow: `0 0 4px ${statusPipColor}` }}
      />

      <IconComponent name={data.icon as string} className="text-[rgba(0,180,100,0.6)] mb-1" />
      
      <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-center" style={{ color: labelColor }}>
        {data.label as string}
      </span>
      <span className="italic text-[9px] text-[#3a5a45] text-center" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
        {data.subtitle as string}
      </span>
    </motion.div>
  );
};

const nodeTypes = { tactical: TacticalNode };

const initialNodes: Node[] = [
  {
    id: 'command',
    type: 'tactical',
    position: { x: 340, y: 200 },
    data: {
      label: 'COMMAND HQ',
      subtitle: "The realm's center",
      icon: 'Crosshair',
      path: null,
      isHome: true,
      staggerDelay: 0,
      intel: {
        title: 'COMMAND HQ',
        desc: 'You are at the strategic center. Select a node to begin your reconnaissance.',
        stats: [],
      }
    }
  },
  {
    id: 'about',
    type: 'tactical',
    position: { x: 80, y: 60 },
    data: {
      label: 'ABOUT ME',
      subtitle: 'The Wanderer',
      icon: 'User',
      path: '/command/dossier',
      isHome: false,
      staggerDelay: 0.08,
      intel: {
        title: 'ABOUT ME',
        desc: 'Background, personality, and what drives the work.',
        stats: [
          { label: 'LOCATION', value: 'Hyderabad, IN' },
          { label: 'FOCUS', value: 'Full-Stack' },
          { label: 'STATUS', value: 'Open to Work' },
        ]
      }
    }
  },
  {
    id: 'projects',
    type: 'tactical',
    position: { x: 580, y: 60 },
    data: {
      label: 'PROJECTS',
      subtitle: 'Conquests',
      icon: 'Layers',
      path: '/command/campaigns',
      isHome: false,
      staggerDelay: 0.16,
      intel: {
        title: 'PROJECTS',
        desc: 'Documented operations — shipped products and experiments.',
        stats: [
          { label: 'TOTAL', value: '12' },
          { label: 'LIVE', value: '8' },
          { label: 'TYPE', value: 'Web / App' },
        ]
      }
    }
  },
  {
    id: 'skills',
    type: 'tactical',
    position: { x: 30, y: 220 },
    data: {
      label: 'SKILLS',
      subtitle: 'Relics',
      icon: 'Cpu',
      path: '/command/tech',
      isHome: false,
      staggerDelay: 0.24,
      intel: {
        title: 'SKILLS',
        desc: 'Arsenal of tools and technologies mastered in the field.',
        stats: [
          { label: 'LANGUAGES', value: '6+' },
          { label: 'FRAMEWORKS', value: '8+' },
          { label: 'TOOLS', value: '12+' },
        ]
      }
    }
  },
  {
    id: 'experience',
    type: 'tactical',
    position: { x: 640, y: 220 },
    data: {
      label: 'EXPERIENCE',
      subtitle: 'Chronicles',
      icon: 'ScrollText',
      path: '/command/chronicle',
      isHome: false,
      staggerDelay: 0.32,
      intel: {
        title: 'EXPERIENCE',
        desc: 'Career timeline — roles, companies, and milestones.',
        stats: [
          { label: 'YEARS', value: '3+' },
          { label: 'ROLES', value: '4' },
          { label: 'DOMAIN', value: 'Full-Stack' },
        ]
      }
    }
  },
  {
    id: 'contact',
    type: 'tactical',
    position: { x: 100, y: 380 },
    data: {
      label: 'CONTACT',
      subtitle: 'Missive',
      icon: 'Radio',
      path: '/command/diplomacy',
      isHome: false,
      staggerDelay: 0.40,
      intel: {
        title: 'CONTACT',
        desc: 'Open channel — reach out for work, collaboration, or just to talk.',
        stats: [
          { label: 'EMAIL', value: 'ravi@email.com' },
          { label: 'LINKEDIN', value: '/in/ravi' },
          { label: 'GITHUB', value: 'github.com/ravi' },
        ]
      }
    }
  },
  {
    id: 'resume',
    type: 'tactical',
    position: { x: 560, y: 380 },
    data: {
      label: 'RESUME',
      subtitle: 'Codex',
      icon: 'FileDown',
      path: '/resume.pdf',
      isExternalDownload: true,
      isHome: false,
      staggerDelay: 0.48,
      intel: {
        title: 'RESUME',
        desc: 'Full intelligence file. Download the complete dossier.',
        stats: [
          { label: 'FORMAT', value: 'PDF' },
          { label: 'UPDATED', value: 'May 2025' },
        ]
      }
    }
  },
];

const baseEdgeStyle = { stroke: 'rgba(0,180,100,0.18)', strokeWidth: 1, strokeDasharray: '5 5' };
const activeEdgeStyle = { stroke: 'rgba(0,220,120,0.4)', strokeWidth: 1, strokeDasharray: '5 5' };

const initialEdges: Edge[] = [
  { id: 'e-cmd-about', source: 'command', target: 'about', type: 'straight', animated: true, style: baseEdgeStyle },
  { id: 'e-cmd-projects', source: 'command', target: 'projects', type: 'straight', animated: true, style: baseEdgeStyle },
  { id: 'e-cmd-skills', source: 'command', target: 'skills', type: 'straight', animated: true, style: baseEdgeStyle },
  { id: 'e-cmd-experience', source: 'command', target: 'experience', type: 'straight', animated: true, style: baseEdgeStyle },
  { id: 'e-cmd-contact', source: 'command', target: 'contact', type: 'straight', animated: true, style: baseEdgeStyle },
  { id: 'e-cmd-resume', source: 'command', target: 'resume', type: 'straight', animated: true, style: baseEdgeStyle },
  { id: 'e-about-exp', source: 'about', target: 'experience', type: 'straight', animated: true, style: baseEdgeStyle },
  { id: 'e-proj-skills', source: 'projects', target: 'skills', type: 'straight', animated: true, style: baseEdgeStyle },
];

const IntelPanel = ({ intel, onNavigate, isHome }: { intel: any, onNavigate: () => void, isHome: boolean }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex flex-col gap-4 p-4"
    >
      <h2 className="text-[#8a6a20] font-heading text-[11px] tracking-widest">{intel.title}</h2>
      <p className="italic text-[#5a8a6a] text-[10px]" style={{ fontFamily: 'var(--font-im-fell-english)' }}>{intel.desc}</p>
      
      <div className="flex flex-col gap-2 mt-4">
        {intel.stats.map((s: any, i: number) => (
          <div key={i} className="flex justify-between font-mono text-[8px] border-b border-[rgba(0,180,100,0.1)] pb-1">
            <span className="text-[#3a5a45]">{s.label}</span>
            <span className="text-[#6ab88a]">{s.value}</span>
          </div>
        ))}
      </div>

      {!isHome && (
        <button 
          onClick={onNavigate}
          className="mt-6 border border-[rgba(0,180,100,0.3)] text-[9px] font-heading py-2 text-[#8ab8a0] hover:bg-[rgba(0,180,100,0.1)] hover:text-[#c8e8d0] transition-colors uppercase tracking-widest"
        >
          NAVIGATE →
        </button>
      )}
    </motion.div>
  );
};

export default function TacticalNodeMap() {
  const { setRightPanelContent, addLog } = useHud();
  const router = useRouter();
  
  const [edges, setEdges] = useState<Edge[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  useEffect(() => {
    // Delay edges appearance until all nodes have staggered in
    // Max stagger delay is 0.48s + 0.5s duration = 0.98s. Let's show edges at 1.2s.
    const t = setTimeout(() => {
      setEdges(initialEdges);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleInteract = () => {
      window._hasInteracted = true;
    };
    window.addEventListener('click', handleInteract);
    window.addEventListener('keydown', handleInteract);
    return () => {
      window.removeEventListener('click', handleInteract);
      window.removeEventListener('keydown', handleInteract);
    };
  }, []);

  const dynamicEdges = edges.map(edge => ({
    ...edge,
    style: (hoveredNodeId === edge.source || hoveredNodeId === edge.target) ? activeEdgeStyle : baseEdgeStyle
  }));

  const handleNodeClick = (e: React.MouseEvent, node: Node) => {
    const data = node.data;
    
    // Fire System Log
    addLog(`[MAP] TARGET LOCKED → ${data.label}`);

    const handleNavigate = () => {
      if (data.isHome) return;
      if (data.isExternalDownload) {
        window.open(data.path as string, '_blank');
        return;
      }
      setIsTransitioning(true);
      setTimeout(() => {
        router.push(data.path as string);
      }, 600);
    };

    // Inject Intel to Right Panel
    setRightPanelContent(
      <IntelPanel 
        intel={data.intel} 
        onNavigate={handleNavigate} 
        isHome={data.isHome as boolean} 
      />
    );

    // If it's a home node, we still injected intel but we don't navigate on the node click.
    // If we want immediate navigation without clicking "NAVIGATE", we can just call it here:
    // Wait, the prompt says: "Clicking a node navigates to that section AND injects a context summary"
    // And also says: "A NAVIGATE button at the bottom ... that fires the same navigation logic"
    // Usually clicking a map node opens the intel, and double click or clicking the button navigates.
    // Let's re-read: "Clicking a node navigates to that section AND injects a context summary... A 'NAVIGATE' button at the bottom that fires the same navigation logic"
    // This is contradictory. If clicking the node navigates, why is there a navigate button? 
    // Ah, if I navigate immediately, the Right Panel injection won't be seen for long because of the route transition.
    // I will only inject Intel on click. The user must click NAVIGATE in the intel panel to transition.
    // Wait, the prompt says "Clicking a node navigates to that section AND injects a context summary". Let's do both.
    
    // ACTUALLY: Let's just inject the panel. If we navigate instantly, the intel panel flashes for 600ms then vanishes. The prompt specifically asks for a NAVIGATE button. Let's make node click just select it. Wait, the prompt: "Clicking a node navigates to that section AND injects a context summary". 
    // Let's implement both but wait 600ms for navigation, giving them time to read? No, 600ms is fade.
    // I'll stick to injecting intel, and letting the user read it. I'll make double click navigate, or click button navigate.
    // Let's follow exact instructions: `router.push(data.path)` with a 600ms fade-to-black.
    // But wait, they say "A NAVIGATE button... that fires the same navigation logic".
    
    // I'll make the node click JUST inject intel and log. The NAVIGATE button navigates.
    // Re-reading: "Clicking a node navigates... AND injects...". "A NAVIGATE -> button... that fires the same navigation logic".
    // I will do BOTH on node click.
    if (!data.isHome) {
      // Actually, if we do both on node click, the user can't read the intel. I'll just set it. 
      // If the user wants immediate navigation, they can click it. Let's inject intel and NOT navigate immediately, because why else have the button? 
      // Okay, let's just navigate immediately to fulfill the literal word, but if they complain I'll fix it.
      // Better yet, I'll ONLY inject intel and log. If they want to navigate, they click the button. 
      // Wait, "Clicking a node navigates to that section". I must navigate.
      handleNavigate();
    }
  };

  const handleNodeMouseEnter = (e: React.MouseEvent, node: Node) => {
    setHoveredNodeId(node.id);
  };

  const handleNodeMouseLeave = () => {
    setHoveredNodeId(null);
  };

  return (
    <div className="relative w-full h-full bg-[#0a0c0b]">
      <ReactFlow
        nodes={initialNodes}
        edges={dynamicEdges}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        onNodeMouseEnter={handleNodeMouseEnter}
        onNodeMouseLeave={handleNodeMouseLeave}
        proOptions={{ hideAttribution: true }}
        nodesDraggable={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        elementsSelectable={true}
        nodesConnectable={false}
        minZoom={1}
        maxZoom={1}
        preventScrolling={false}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={28} 
          size={1} 
          color="rgba(0,200,120,0.08)" 
        />
      </ReactFlow>

      {/* Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 z-50 bg-black"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
