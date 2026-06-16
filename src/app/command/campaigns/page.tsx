"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, Lock } from "lucide-react";
import { useHud } from "@/components/HudProvider";

type Campaign = {
  id: string;
  codename: string;
  name: string;
  status: 'ACTIVE' | 'COMPLETE' | 'CLASSIFIED';
  category: string;
  year: string;
  description: string;
  stack: string[];
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
  isHighValue?: boolean;
};

const campaigns: Campaign[] = [
  {
    id: "campus-compass",
    codename: "CAMPUS COMPASS",
    name: "Campus Compass",
    description: "Smart campus navigation system with real-time classroom availability tracking and indoor wayfinding for university environments.",
    stack: ["JavaScript", "React", "Next.js", "Vercel"],
    liveUrl: "https://campus-compass-two-rho.vercel.app",
    repoUrl: "https://github.com/Ravichandra-Arusani/Campus-Compass",
    status: "COMPLETE",
    category: "Web App",
    year: "2024",
    outcome: "Successfully Deployed",
  },
  {
    id: "ydfa",
    codename: "YDFA",
    name: "YDFA",
    description: "Customized event planning platform for colonies, groups, and associations to coordinate and celebrate community events.",
    stack: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/Ravichandra-Arusani/YDFA",
    status: "COMPLETE",
    category: "Web App",
    year: "2024",
    outcome: "Completed",
  },
  {
    id: "automate",
    codename: "AUTOMATE",
    name: "Automate",
    description: "Python automation toolkit for streamlining repetitive development workflows and file management tasks.",
    stack: ["Python"],
    repoUrl: "https://github.com/Ravichandra-Arusani/Automate",
    status: "COMPLETE",
    category: "Tool",
    year: "2024",
    outcome: "Completed",
  },
  {
    id: "manager",
    codename: "MANAGER",
    name: "Manager",
    description: "AI-assisted project management dashboard for tracking and organising all projects built using AI tools.",
    stack: ["JavaScript", "HTML", "CSS"],
    repoUrl: "https://github.com/Ravichandra-Arusani/Manager",
    status: "ACTIVE",
    category: "Web App",
    year: "2024",
    outcome: "In Progress",
  },
  {
    id: "portfolia",
    codename: "PORTFOLIA",
    name: "Portfolia",
    description: "Experimental portfolio side project used to explore new frontend techniques and design patterns.",
    stack: ["JavaScript", "HTML", "CSS"],
    repoUrl: "https://github.com/Ravichandra-Arusani/Portfolia",
    status: "ACTIVE",
    category: "Web App",
    year: "2024",
    outcome: "In Progress",
  },
];

const statusStyles = {
  ACTIVE: { text: '#00aa60', bg: 'rgba(0,170,96,0.12)', border: 'rgba(0,170,96,0.3)' },
  COMPLETE: { text: '#5a7a5a', bg: 'rgba(90,122,90,0.08)', border: 'rgba(90,122,90,0.2)' },
  CLASSIFIED: { text: '#8a6a20', bg: 'rgba(138,106,32,0.1)', border: 'rgba(138,106,32,0.25)' },
};

const CampaignCard = ({ campaign, onClick }: { campaign: Campaign, onClick: () => void }) => {
  const isClassified = campaign.status === 'CLASSIFIED';
  const styles = statusStyles[campaign.status];

  return (
    <div
      onClick={onClick}
      className="group relative flex flex-col p-4 cursor-pointer transition-all duration-200 h-full"
      style={{
        backgroundColor: 'rgba(0, 18, 8, 0.85)',
        border: '1px solid rgba(0, 180, 100, 0.18)',
        borderTop: campaign.isHighValue ? '2px solid rgba(0,204,112,0.5)' : '1px solid rgba(0, 180, 100, 0.18)',
      }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        .group:hover {
          border-color: rgba(0, 220, 120, 0.45) !important;
          border-top-color: ${campaign.isHighValue ? 'rgba(0, 220, 120, 0.8) !important' : 'rgba(0, 220, 120, 0.45) !important'};
          background-color: rgba(0, 30, 15, 0.95) !important;
          box-shadow: 0 0 20px rgba(0, 180, 100, 0.06);
          transform: translateY(-2px);
        }
      `}} />
      
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <span className="text-[#00cc70] text-[8px] font-heading tracking-[0.15em]">{campaign.id}</span>
        <div className="flex flex-col items-end gap-1">
          {campaign.isHighValue && (
            <span className="text-[#00cc70] text-[7px] font-heading tracking-widest">★ HIGH VALUE</span>
          )}
          <div 
            className="flex items-center gap-2 px-[7px] py-[2px] border"
            style={{ backgroundColor: styles.bg, borderColor: styles.border }}
          >
            {campaign.status === 'ACTIVE' && (
              <span className="w-1 h-1 rounded-full bg-[#00aa60] animate-pulse" />
            )}
            <span className="font-mono text-[8px] uppercase" style={{ color: styles.text }}>
              {campaign.status}
            </span>
          </div>
        </div>
      </div>

      {/* Codename */}
      <div className="mb-3">
        <h3 className="font-heading text-[11px] text-[#5a8a6a] tracking-[0.18em] uppercase leading-none mb-1">
          {campaign.name}
        </h3>
        <p className="text-[13px] text-[#8ab8a0] italic" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
          {campaign.description}
        </p>
      </div>

      <div className="h-[1px] w-full bg-[rgba(0,180,100,0.08)] mb-3" />

      {/* Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {campaign.stack.map((tech, i) => (
          <span 
            key={i} 
            className="font-mono text-[8px] text-[#3a6a45] border border-[rgba(0,180,100,0.12)] px-[6px] py-[1px]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Outcome */}
      <div className="mb-4 flex flex-wrap items-baseline gap-1">
        <span className="font-heading text-[8px] text-[#3a5a40]">► OUTCOME:</span>
        <span className="font-mono text-[8px] text-[#5a9a6a]">{campaign.outcome}</span>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-auto pt-2 border-t border-[rgba(0,180,100,0.05)]">
        <span className="font-heading text-[8px] text-[#3a5a40] border border-[rgba(0,180,100,0.1)] px-2 py-1">
          {campaign.year}
        </span>
        
        <div className="flex gap-2">
          {isClassified ? (
            <span className="font-heading text-[8px] text-[#00cc70]">[REDACTED]</span>
          ) : (
            <>
              {campaign.repoUrl && (
                <button 
                  onClick={(e) => { e.stopPropagation(); window.open(campaign.repoUrl, '_blank'); }}
                  className="w-[24px] md:w-6 h-[24px] md:h-6 flex items-center justify-center text-[#3a6a45] hover:text-[#00cc70] transition-colors"
                >
                  <GitBranch size={13} />
                </button>
              )}
              {campaign.liveUrl && (
                <button 
                  onClick={(e) => { e.stopPropagation(); window.open(campaign.liveUrl, '_blank'); }}
                  className="w-[24px] md:w-6 h-[24px] md:h-6 flex items-center justify-center text-[#3a6a45] hover:text-[#00cc70] transition-colors"
                >
                  <ExternalLink size={13} />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const ClassifiedPanel = () => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
    className="flex flex-col items-center justify-center h-full p-4 text-center gap-4 mt-12"
  >
    <Lock size={20} className="text-[rgba(138,106,32,0.4)]" />
    <span className="font-heading text-[8px] text-[#8a6a20]">ACCESS DENIED — INSUFFICIENT CLEARANCE</span>
  </motion.div>
);

const IntelPanel = ({ campaign }: { campaign: Campaign }) => {
  if (campaign.status === 'CLASSIFIED') return <ClassifiedPanel />;

  const styles = statusStyles[campaign.status];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4 p-4">
      <h2 className="text-[#00cc70] font-heading text-[10px] tracking-widest">{campaign.name}</h2>
      <p className="italic text-[#8ab8a0] text-[10px]" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
        {campaign.description}
      </p>

      <div 
        className="self-start flex items-center gap-2 px-[7px] py-[2px] border mt-2"
        style={{ backgroundColor: styles.bg, borderColor: styles.border }}
      >
        <span className="font-mono text-[8px] uppercase" style={{ color: styles.text }}>
          {campaign.status}
        </span>
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <span className="font-heading text-[8px] text-[#3a5a40]">STACK</span>
        <div className="flex flex-wrap gap-2">
          {campaign.stack.map((tech, i) => (
            <span key={i} className="font-mono text-[8px] text-[#3a6a45] border border-[rgba(0,180,100,0.12)] px-[6px] py-[1px]">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <span className="font-heading text-[8px] text-[#3a5a40]">OUTCOME</span>
        <span className="font-mono text-[9px] text-[#5a9a6a]">{campaign.outcome}</span>
      </div>

      <div className="flex flex-col gap-2 mt-6">
        {campaign.liveUrl && (
          <button 
            onClick={() => window.open(campaign.liveUrl, '_blank')}
            className="w-full border border-[rgba(0,180,100,0.3)] text-[9px] font-heading py-2 text-[#8ab8a0] hover:bg-[rgba(0,180,100,0.1)] hover:text-[#00cc70] transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
          >
            <ExternalLink size={10} /> VIEW LIVE DEPLOYMENT
          </button>
        )}
        {campaign.repoUrl && (
          <button 
            onClick={() => window.open(campaign.repoUrl, '_blank')}
            className="w-full border border-[rgba(0,180,100,0.3)] text-[9px] font-heading py-2 text-[#8ab8a0] hover:bg-[rgba(0,180,100,0.1)] hover:text-[#00cc70] transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
          >
            <GitBranch size={10} /> ACCESS REPOSITORY
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default function CampaignsPage() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'ACTIVE' | 'COMPLETE' | 'CLASSIFIED'>('ALL');
  const { addLog, setRightPanelContent } = useHud();

  useEffect(() => {
    addLog(`[NAV] ACCESSED CAMPAIGNS — OPERATIONS BOARD LOADED`);
  }, []);

  const filteredCampaigns = campaigns.filter(c => activeFilter === 'ALL' || c.status === activeFilter);

  const handleCardClick = (campaign: Campaign) => {
    addLog(`[OPS] FILE ACCESSED → ${campaign.id}: ${campaign.codename}`);
    setRightPanelContent(<IntelPanel campaign={campaign} />);
  };

  const FilterButton = ({ filter }: { filter: typeof activeFilter }) => {
    const isActive = activeFilter === filter;
    return (
      <button
        onClick={() => setActiveFilter(filter)}
        className="font-mono text-[9px] transition-colors"
        style={{
          color: isActive ? '#00cc70' : '#3a5a40',
          borderColor: isActive ? 'rgba(0,220,120,0.4)' : 'rgba(0,180,100,0.1)',
          borderWidth: 1,
          backgroundColor: isActive ? 'rgba(0,180,100,0.06)' : 'transparent',
          padding: '3px 12px',
        }}
      >
        {filter}
      </button>
    );
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#0a0c0b] overflow-hidden">
      
      {/* Title Bar */}
      <div className="w-full border-b border-[rgba(0,180,100,0.08)] px-4 md:px-6 py-4 flex justify-between items-end flex-wrap gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-heading text-[10px] text-[#3a5a40] tracking-[0.25em]">[CAMPAIGNS]</span>
          <span className="font-mono text-[7px] text-[#2a4a30] uppercase">CLASSIFIED OPERATIONS — FIELD REPORTS</span>
        </div>
        <div className="font-heading text-[9px] text-[#5a8a6a] border border-[rgba(0,180,100,0.15)] px-[10px] py-[3px]">
          [ {campaigns.length} OPERATIONS LOGGED ]
        </div>
      </div>

      {/* Filter Bar */}
      <div className="px-4 md:px-6 py-[10px] flex justify-between items-center flex-wrap gap-4 border-b border-[rgba(0,180,100,0.03)]">
        <div className="flex flex-wrap gap-2">
          <FilterButton filter="ALL" />
          <FilterButton filter="ACTIVE" />
          <FilterButton filter="COMPLETE" />
          <FilterButton filter="CLASSIFIED" />
        </div>
        
        {/* Decorative Sort */}
        {/* TODO: implement sort */}
        <button className="font-mono text-[9px] text-[#3a5a40] border border-[rgba(0,180,100,0.1)] px-[12px] py-[3px]">
          SORT: [ RECENT ▾ ]
        </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 pb-24">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCampaigns.map((campaign, i) => (
              <motion.div
                key={campaign.id}
                layout
                initial="hidden"
                animate="show"
                exit="exit"
                custom={i}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.98 },
                  show: (index) => ({
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { delay: index * 0.06, duration: 0.45, ease: "easeOut" }
                  }),
                  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
                }}
                className="h-full"
              >
                <CampaignCard campaign={campaign} onClick={() => handleCardClick(campaign)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      
    </div>
  );
}
