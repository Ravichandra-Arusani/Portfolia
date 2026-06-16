"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { useHud } from "@/components/HudProvider";

type EntryType = 'role' | 'education' | 'milestone';

type TimelineEntry = {
  id: string;
  type: EntryType;
  period: string;
  isCurrent?: boolean;
  title: string;
  organisation: string;
  location: string;
  description: string;
  achievements: string[];
  tags: string[];
  icon: string;
};

const timeline: TimelineEntry[] = [
  {
    id: "edu-current",
    type: "education",
    period: "2024 — Present",
    isCurrent: true,
    title: "B.Tech — Computer Science & Engineering",
    organisation: "Currently Enrolled",
    location: "Remote/Local",
    description: "Core computer science studies.",
    achievements: [
      "Building full-stack web applications independently using React, Next.js, and Python.",
      "Developed Campus Compass — a smart campus navigation system deployed on Vercel.",
      "Actively exploring AI-assisted development workflows and prompt engineering.",
    ],
    tags: ["React", "Next.js", "Python"],
    icon: "GraduationCap",
  },
  {
    id: "nasscom",
    type: "milestone",
    period: "2026",
    isCurrent: false,
    title: "Participant — Vibe Coding Sessions",
    organisation: "NASSCOM",
    location: "Remote",
    description: "Skill development in AI and modern web dev.",
    achievements: [
      "Attended prompt-to-production workshops focused on AI-driven development pipelines.",
      "Worked with scaffolding tools to accelerate project delivery from idea to deployment.",
    ],
    tags: ["AI", "Scaffolding", "Prompt Engineering"],
    icon: "Zap",
  },
  {
    id: "self-projects",
    type: "role",
    period: "2024 — Present",
    isCurrent: true,
    title: "Independent Developer",
    organisation: "Self-Directed",
    location: "Remote",
    description: "Independent exploration and execution of diverse tech projects.",
    achievements: [
      "Shipped 5+ projects spanning web apps, automation tools, and event platforms.",
      "Designed and built this portfolio using Next.js, Tailwind CSS v4, Framer Motion, and ReactFlow.",
      "Managed full project lifecycle from ideation through deployment on Vercel.",
    ],
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "ReactFlow"],
    icon: "Briefcase",
  },
];

const IconComponent = ({ name, className }: { name: string, className?: string }) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon className={className} size={12} /> : null;
};

const TimelineCard = ({ entry, index }: { entry: TimelineEntry, index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { addLog, setRightPanelContent } = useHud();

  const isEdu = entry.type === "education";
  const spineDiamondColor = isEdu ? "#8a6a20" : (entry.isCurrent ? "#00cc70" : "#2a5a40");

  const handleClick = () => {
    addLog(`[CHR] RECORD ACCESSED → ${entry.id}: ${entry.title}`);
    setRightPanelContent(
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4 p-4">
        <h2 className="text-[#8a6a20] font-heading text-[11px] tracking-widest">{entry.title}</h2>
        <p className="italic text-[#8ab8a0] text-[11px]" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
          {entry.organisation} — {entry.location}
        </p>
        <span className="font-heading text-[8px] text-[#3a5a40]">{entry.period}</span>
        
        <div className="flex flex-col gap-2 mt-4">
          <span className="font-heading text-[8px] text-[#3a5a40]">FIELD NOTES</span>
          <ul className="flex flex-col gap-2">
            {entry.achievements.map((ach, i) => (
              <li key={i} className="font-mono text-[9px] text-[#5a9a6a] flex gap-2">
                <span className="text-[#8a6a20] shrink-0">►</span> <span>{ach}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[rgba(0,180,100,0.1)]">
          {entry.tags.map((tag, i) => (
            <span key={i} className="font-mono text-[8px] text-[#3a6a45] border border-[rgba(0,180,100,0.12)] px-[6px] py-[1px]">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <div ref={ref} className="relative flex w-full mb-[24px]">
      
      {/* Spine connection elements */}
      <motion.div 
        className="absolute left-[8px] md:left-[32px] top-[24px] flex items-center z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        <motion.div 
          className="w-[8px] h-[8px] rotate-45 shrink-0 absolute left-[-4px]"
          style={{ backgroundColor: spineDiamondColor, boxShadow: entry.isCurrent ? '0 0 10px #00cc70' : 'none' }}
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4 }}
        />
        <motion.div 
          className="h-[1px] bg-[rgba(0,180,100,0.1)] absolute left-[4px] w-[20px] md:w-[48px] origin-left"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>

      {/* Card Content */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={isInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        onClick={handleClick}
        className="group flex flex-col p-[14px_16px] cursor-pointer transition-all duration-200 w-full ml-[28px] md:ml-[80px]"
        style={{
          backgroundColor: 'rgba(0,18,8,0.85)',
          border: '1px solid rgba(0,180,100,0.15)',
          borderLeft: isEdu ? '2px solid rgba(138,106,32,0.3)' : '1px solid rgba(0,180,100,0.15)',
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          .group:hover {
            border-color: rgba(0, 220, 120, 0.35) !important;
            border-left-color: ${isEdu ? 'rgba(180, 140, 50, 0.6) !important' : 'rgba(0, 220, 120, 0.35) !important'};
            background-color: rgba(0, 30, 15, 0.95) !important;
            transform: translateY(-1px);
          }
        `}} />
        
        {/* Card Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2 gap-2">
          <span className="text-[#8a6a20] text-[8px] font-heading">{entry.period}</span>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
            {entry.isCurrent && (
              <span className="font-mono text-[8px] text-[#00cc70] bg-[rgba(0,170,96,0.1)] border border-[rgba(0,170,96,0.25)] px-[6px] py-[2px] flex items-center gap-1">
                <span className="animate-pulse">●</span> ACTIVE DEPLOYMENT
              </span>
            )}
            <span className="text-[#2a4a30] text-[8px] font-mono">{entry.id}</span>
          </div>
        </div>
        <div className="h-[1px] w-full bg-[rgba(0,180,100,0.08)] mb-3" />

        {/* Organisation + Role */}
        <div className="mb-3">
          <h3 className="font-heading text-[13px] text-[#8ab8a0] font-semibold mb-1">
            {entry.title}
          </h3>
          <div className="flex items-center gap-2">
            <IconComponent name={entry.icon} className="text-[rgba(0,180,100,0.4)] shrink-0" />
            <p className="text-[11px] text-[#4a7a58] italic" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
              {entry.organisation} — {entry.location}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-[11px] text-[#4a7a58] italic leading-[1.8] mb-4" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
          {entry.description}
        </p>

        {/* Achievements */}
        <div className="mb-4">
          <div className="font-mono text-[8px] text-[#2a4a30] mb-2">[FIELD NOTES]</div>
          <ul className="flex flex-col gap-1">
            {entry.achievements.map((ach, i) => (
              <li key={i} className="font-mono text-[9px] text-[#5a9a6a] flex gap-2">
                <span className="text-[#8a6a20] shrink-0">►</span> <span>{ach}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {entry.tags.map((tag, i) => (
            <span key={i} className="font-mono text-[8px] text-[#3a6a45] border border-[rgba(0,180,100,0.12)] px-[6px] py-[1px]">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default function ChroniclePage() {
  const { addLog } = useHud();

  useEffect(() => {
    addLog(`[NAV] ACCESSED CHRONICLE — SERVICE RECORD LOADED`);
  }, []);

  const deployCount = timeline.filter(t => t.type === 'role').length;

  return (
    <div className="w-full h-full flex justify-center bg-[#0a0c0b] overflow-y-auto overflow-x-hidden hide-scrollbar relative">
      <div className="w-full max-w-[680px] p-4 md:p-6 pb-24 relative flex flex-col">
        
        {/* Header */}
        <div className="w-full border-b border-[rgba(0,180,100,0.08)] pb-[12px] mb-[32px] flex justify-between items-end flex-wrap gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-heading text-[10px] text-[#3a5a40] tracking-[0.25em]">[CHRONICLE]</span>
            <span className="font-mono text-[7px] text-[#2a4a30] uppercase">FIELD DEPLOYMENT RECORD — CHRONOLOGICAL</span>
          </div>
          <div className="font-heading text-[8px] text-[#3a5a40]">
            [ {deployCount} DEPLOYMENTS LOGGED ]
          </div>
        </div>

        {/* Timeline Spine */}
        <div className="relative w-full">
          <motion.div 
            className="absolute top-0 bottom-0 w-[1px] bg-[rgba(0,180,100,0.15)] left-[8px] md:left-[32px] origin-top z-0"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
          />

          {timeline.map((entry, index) => (
            <TimelineCard key={entry.id} entry={entry} index={index} />
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
