"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { useHud } from "@/components/HudProvider";

type SkillTier = 1 | 2 | 3 | 4 | 5;

type Skill = {
  name: string;
  tier: SkillTier;
  label: 'EXPERT' | 'ADVANCED' | 'PROFICIENT' | 'FAMILIAR' | 'LEARNING';
  note: string;
  years?: string;
  icon?: string;
};

type SkillCategory = {
  id: string;
  codename: string;
  name: string;
  icon: string;
  description: string;
  skills: Skill[];
};

const categories: SkillCategory[] = [
  {
    id: "frontend",
    codename: "FRONTEND",
    name: "Frontend",
    icon: "Monitor",
    description: "Client-side systems and UI development.",
    skills: [
      { name: "JavaScript", tier: 5, label: "EXPERT", note: "Core language." },
      { name: "React", tier: 4, label: "ADVANCED", note: "Component architecture." },
      { name: "Next.js", tier: 4, label: "ADVANCED", note: "App router & SSR." },
      { name: "HTML & CSS", tier: 5, label: "EXPERT", note: "Markup and styling." },
      { name: "Tailwind CSS", tier: 4, label: "ADVANCED", note: "Utility-first styling." },
      { name: "Framer Motion", tier: 3, label: "PROFICIENT", note: "Animations & transitions." },
      { name: "TypeScript", tier: 3, label: "PROFICIENT", note: "Static typing." },
    ],
  },
  {
    id: "backend",
    codename: "BACKEND",
    name: "Backend & Scripting",
    icon: "Server",
    description: "Server-side logic and automation.",
    skills: [
      { name: "Python", tier: 4, label: "ADVANCED", note: "Scripting and automation." },
      { name: "Node.js", tier: 3, label: "PROFICIENT", note: "Server runtime." },
      { name: "REST APIs", tier: 3, label: "PROFICIENT", note: "API development." },
    ],
  },
  {
    id: "tools",
    codename: "TOOLS",
    name: "Tools & Platforms",
    icon: "Wrench",
    description: "Development tools and deployment platforms.",
    skills: [
      { name: "Git & GitHub", tier: 4, label: "ADVANCED", note: "Version control." },
      { name: "Vercel", tier: 4, label: "ADVANCED", note: "Deployment and hosting." },
      { name: "VS Code", tier: 5, label: "EXPERT", note: "Primary IDE." },
      { name: "ReactFlow", tier: 3, label: "PROFICIENT", note: "Node-based UI mapping." },
    ],
  },
  {
    id: "ai",
    codename: "AI WORKFLOW",
    name: "AI & Workflow",
    icon: "Cpu",
    description: "AI-assisted development practices.",
    skills: [
      { name: "Prompt Engineering", tier: 4, label: "ADVANCED", note: "Instructing LLMs." },
      { name: "AI-Assisted Dev", tier: 4, label: "ADVANCED", note: "AI code generation workflows." },
      { name: "Gemini", tier: 3, label: "PROFICIENT", note: "Google's AI models." },
    ],
  },
];

const tierColors: Record<SkillTier, string> = {
  5: "#00cc70", // EXPERT
  4: "#5aaa70", // ADVANCED
  3: "#3a7a50", // PROFICIENT
  2: "#2a5a40", // FAMILIAR
  1: "#1a3a28", // LEARNING
};

const IconComponent = ({ name, className }: { name: string, className?: string }) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon className={className} size={14} /> : null;
};

const BlockBar = ({ tier }: { tier: number }) => {
  const color = tierColors[Math.round(tier) as SkillTier] || tierColors[1];
  return (
    <div className="flex gap-[2px]">
      {[1, 2, 3, 4, 5].map((i) => {
        const isFilled = i <= tier;
        return (
          <div
            key={i}
            className="w-[5px] h-[10px]"
            style={{
              backgroundColor: isFilled ? color : "rgba(0,100,50,0.08)",
              border: `1px solid ${isFilled ? color : "rgba(0,180,100,0.1)"}`,
            }}
          />
        );
      })}
    </div>
  );
};

const IntelPanel = ({ skill }: { skill: Skill }) => {
  const color = tierColors[skill.tier];
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4 p-4">
      <h2 className="text-[#8a6a20] font-heading text-[11px] tracking-widest">{skill.name}</h2>
      
      <div 
        className="self-start flex items-center gap-2 px-[7px] py-[2px] border mt-2"
        style={{ backgroundColor: 'rgba(0,180,100,0.05)', borderColor: color }}
      >
        <span className="font-mono text-[8px] uppercase" style={{ color: color }}>
          {skill.label}
        </span>
      </div>

      <p className="italic text-[#8ab8a0] text-[11px] mt-2 leading-[1.7]" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
        {skill.note}
      </p>

      {skill.years && (
        <div className="flex flex-col gap-2 mt-2">
          <span className="font-heading text-[8px] text-[#3a5a40]">FIELD TIME</span>
          <span className="font-mono text-[9px] text-[#5a9a6a]">{skill.years}</span>
        </div>
      )}

      <div className="mt-6 border-t border-[rgba(0,180,100,0.1)] pt-4">
        <p className="font-mono text-[8px] text-[#2a4a30]">
          Field assessment: {skill.label} proficiency confirmed across multiple active deployments.
        </p>
      </div>
    </motion.div>
  );
};

export default function SkillsPage() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const { addLog, setRightPanelContent } = useHud();

  useEffect(() => {
    addLog(`[NAV] ACCESSED TECH TREE — ARSENAL MANIFEST LOADED`);
  }, []);

  const activeCategory = useMemo(() => categories.find(c => c.id === activeCategoryId) || categories[0], [activeCategoryId]);

  const stats = useMemo(() => {
    const allSkills = categories.flatMap(c => c.skills);
    const total = allSkills.length;
    const expert = allSkills.filter(s => s.tier === 5).length;
    const avgTier = allSkills.reduce((acc, s) => acc + s.tier, 0) / total;
    let readinessLabel = "BASIC";
    if (avgTier >= 4.5) readinessLabel = "EXPERT";
    else if (avgTier >= 3.5) readinessLabel = "ADV. ";
    else if (avgTier >= 2.5) readinessLabel = "PROF.";

    return { total, expert, avgTier, readinessLabel };
  }, []);

  const handleSkillClick = (skill: Skill) => {
    addLog(`[TECH] ASSET INSPECTED → ${skill.name}`);
    setRightPanelContent(<IntelPanel skill={skill} />);
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row bg-[#0a0c0b] overflow-hidden">
      
      {/* Mobile Horizontal Nav */}
      <div className="md:hidden flex overflow-x-auto w-full border-b border-[rgba(0,180,100,0.08)] hide-scrollbar shrink-0">
        {categories.map(c => {
          const isActive = c.id === activeCategoryId;
          return (
            <button
              key={c.id}
              onClick={() => setActiveCategoryId(c.id)}
              className="flex flex-col items-center justify-center p-3 min-w-[80px] gap-1 transition-all"
              style={{
                borderBottom: isActive ? '2px solid #00cc70' : '2px solid transparent',
                backgroundColor: isActive ? 'rgba(0,180,100,0.05)' : 'transparent',
              }}
            >
              <IconComponent name={c.icon} className={isActive ? 'text-[#00cc70]' : 'text-[#3a5a40]'} />
              <span className="font-mono text-[9px]" style={{ color: isActive ? '#00cc70' : '#3a5a40' }}>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop Left Nav */}
      <div className="hidden md:flex flex-col w-[220px] h-full border-r border-[rgba(0,180,100,0.08)] overflow-y-auto shrink-0">
        <div className="p-4 md:p-6 pb-2">
          <div className="font-mono text-[8px] text-[#2a4a30] tracking-[0.2em] pb-[8px] border-b border-[rgba(0,180,100,0.07)] uppercase">
            [WEAPON CLASS]
          </div>
        </div>
        
        <div className="flex flex-col gap-1 px-4 md:px-6">
          {categories.map(c => {
            const isActive = c.id === activeCategoryId;
            return (
              <button
                key={c.id}
                onClick={() => setActiveCategoryId(c.id)}
                className="flex flex-col w-full text-left p-[8px_10px] transition-all duration-150 border-l-[2px] group"
                style={{
                  borderLeftColor: isActive ? '#00cc70' : 'transparent',
                  backgroundColor: isActive ? 'rgba(0,180,100,0.05)' : 'transparent',
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <IconComponent 
                      name={c.icon} 
                      className={`transition-colors ${isActive ? 'text-[rgba(0,220,120,0.7)]' : 'text-[#3a5a40] group-hover:text-[#5a9a6a]'}`} 
                    />
                    <span 
                      className={`font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${isActive ? 'text-[#00cc70]' : 'text-[#3a5a40] group-hover:text-[#5a9a6a]'}`}
                    >
                      {c.codename}
                    </span>
                  </div>
                  <span className="font-heading text-[7px] text-[#3a5a40]">[{c.skills.length}]</span>
                </div>
                <span className="italic text-[10px] text-[#3a5a45] mt-1 ml-6" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
                  {c.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="px-4 md:px-6 mt-6">
          <div className="border border-[rgba(0,180,100,0.07)] p-[8px] flex flex-col gap-2 font-mono text-[8px] text-[#2a4a30]">
            <div>TOTAL SKILLS: {stats.total}</div>
            <div className="flex items-center gap-2">
              AVG READINESS: <BlockBar tier={stats.avgTier} /> {stats.readinessLabel}
            </div>
            <div>EXPERT-TIER: {stats.expert}</div>
          </div>
        </div>
      </div>

      {/* Right Panel (Active Category) */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 relative overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.15, ease: "easeIn" }}
            className="flex flex-col"
          >
            {/* Header */}
            <div className="border-b border-[rgba(0,180,100,0.08)] pb-[12px] mb-[16px] flex justify-between items-start flex-wrap gap-4">
              <div>
                <h2 className="font-heading text-[11px] text-[#3a5a40] tracking-[0.25em]">{activeCategory.codename}</h2>
                <h3 className="italic text-[16px] text-[#8ab8a0]" style={{ fontFamily: 'var(--font-im-fell-english)' }}>{activeCategory.name}</h3>
                <p className="font-mono text-[9px] text-[#2a4a30] mt-1">{activeCategory.description}</p>
              </div>
              <div className="font-heading text-[8px] text-[#3a5a40]">
                [ {activeCategory.skills.length} ASSETS CATALOGUED ]
              </div>
            </div>

            {/* Skill Rows */}
            <div className="flex flex-col">
              {activeCategory.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  onClick={() => handleSkillClick(skill)}
                  className="group flex flex-col md:flex-row md:items-center gap-2 md:gap-4 border-b border-[rgba(0,180,100,0.05)] py-3 px-2 cursor-pointer transition-all duration-150 hover:bg-[rgba(0,180,100,0.03)]"
                >
                  <div className="flex items-center gap-3 md:w-[140px] shrink-0">
                    <div 
                      className={`w-[6px] h-[6px] rounded-full shrink-0 ${skill.tier === 5 ? 'animate-pulse' : ''}`}
                      style={{ backgroundColor: tierColors[skill.tier] }}
                    />
                    <span className="font-mono text-[11px] text-[#8ab8a0] group-hover:text-[#c8e8d0] transition-colors truncate">
                      {skill.name}
                    </span>
                  </div>

                  <p 
                    className="italic text-[10px] text-[#3a5a45] flex-1 transition-all duration-150 md:overflow-hidden md:text-ellipsis md:whitespace-nowrap md:group-hover:whitespace-normal md:group-hover:overflow-visible" 
                    style={{ fontFamily: 'var(--font-im-fell-english)' }}
                  >
                    {skill.note}
                  </p>

                  <div className="flex items-center justify-between md:justify-end gap-4 mt-2 md:mt-0 shrink-0 w-full md:w-auto">
                    <span className="font-mono text-[8px] md:w-[80px] text-left md:text-right" style={{ color: tierColors[skill.tier] }}>
                      {skill.label}
                    </span>
                    
                    <div className="w-[38px] shrink-0">
                      <BlockBar tier={skill.tier} />
                    </div>

                    {skill.years ? (
                      <span className="font-heading text-[7px] text-[#2a4a30] md:w-[32px] text-right">
                        {skill.years}
                      </span>
                    ) : (
                      <span className="md:w-[32px]" /> // Placeholder for alignment
                    )}
                  </div>
                  
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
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
