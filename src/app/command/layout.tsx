"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { HudProvider, useHud } from "@/components/HudProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Map, FolderGit2, GitMerge, FileText, Mail, Activity, Terminal } from "lucide-react";

function TopCommandBar() {
  const [time, setTime] = useState("");
  
  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    updateTime();
    const int = setInterval(updateTime, 1000);
    return () => clearInterval(int);
  }, []);

  return (
    <header className="h-14 border-b border-gunmetal bg-charcoal/90 backdrop-blur flex items-center justify-between px-6 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-crimson">
          <Shield size={18} />
          <span className="font-heading font-bold tracking-widest text-lg">CMDR. RAVI</span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-parchment/60 font-mono uppercase">
          <Activity size={14} className="text-cyan animate-pulse" />
          <span>Status: ACTIVE</span>
        </div>
      </div>
      
      <div className="flex items-center gap-6 text-xs text-parchment/60 font-mono">
        <span className="hidden md:block">REGION: SOUTHERN SECTOR</span>
        <span className="hidden sm:block text-gold">CLEARANCE: STRATEGIST</span>
        <span className="text-cyan font-bold">{time} T-MINUS</span>
      </div>
    </header>
  );
}

function LeftNavRail() {
  const pathname = usePathname();
  const router = useRouter();
  const { addLog } = useHud();
  
  const navItems = [
    { label: "TACTICAL MAP", icon: Map, path: "/command", log: "Accessed Tactical Map." },
    { label: "DOSSIER", icon: FileText, path: "/command/dossier", log: "Accessing Commander Dossier." },
    { label: "CAMPAIGNS", icon: FolderGit2, path: "/command/campaigns", log: "Campaign Archive synchronizing..." },
    { label: "TECH TREE", icon: GitMerge, path: "/command/tech", log: "TECH TREE ANALYSIS COMPLETE." },
    { label: "WAR CHRONICLE", icon: Activity, path: "/command/chronicle", log: "Loading Chronicle history." },
    { label: "DIPLOMACY", icon: Mail, path: "/command/diplomacy", log: "Opening Diplomatic Channels." },
  ];

  const handleNav = (path: string, logMsg: string) => {
    if (pathname !== path) {
      addLog(logMsg);
      router.push(path);
    }
  };

  return (
    <nav className="w-16 md:w-64 border-r border-gunmetal bg-charcoal/80 flex flex-col z-40 shadow-[4px_0_20px_rgba(0,0,0,0.3)]">
      <div className="flex-1 py-6 flex flex-col gap-2 relative">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => {
                if (pathname !== item.path) addLog(item.log);
              }}
              className={`flex items-center gap-4 px-4 py-3 mx-2 rounded transition-all duration-300 group relative
                ${isActive ? "bg-gunmetal/50 text-cyan border border-gunmetal/50 shadow-inner" : "text-parchment/60 hover:bg-gunmetal/30 hover:text-parchment"}
              `}
            >
              <item.icon size={20} className={isActive ? "text-cyan" : "group-hover:text-gold transition-colors"} strokeWidth={isActive ? 2 : 1.5} />
              <span className="hidden md:block font-heading tracking-wider text-sm">{item.label}</span>
              {isActive && (
                <motion.div layoutId="nav-indicator" className="absolute left-0 top-0 bottom-0 w-1 bg-cyan rounded-r shadow-[0_0_10px_rgba(0,255,255,0.5)]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function RightIntelligencePanel() {
  const { rightPanelContent } = useHud();
  return (
    <aside className="w-80 border-l border-gunmetal bg-charcoal/80 hidden xl:flex flex-col z-40 p-6 shadow-[-4px_0_20px_rgba(0,0,0,0.3)]">
      <h3 className="font-heading tracking-widest text-gold text-sm border-b border-gunmetal pb-2 mb-4">INTELLIGENCE PANEL</h3>
      <div className="flex-1 overflow-y-auto font-mono text-sm scrollbar-hide">
        <AnimatePresence mode="wait">
          {rightPanelContent ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {rightPanelContent}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-parchment/30 animate-pulse mt-10 text-center flex flex-col items-center gap-4"
            >
              <Activity className="w-8 h-8 opacity-50" />
              AWAITING TARGET SELECTION...
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}

function BottomSystemFeed() {
  const { logs } = useHud();
  const currentLog = logs[logs.length - 1];
  
  return (
    <footer className="h-10 border-t border-gunmetal bg-charcoal/95 flex items-center px-4 z-50 font-mono text-xs overflow-hidden shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-3 text-parchment/70 w-full">
        <Terminal size={14} className="text-cyan shrink-0" />
        <div className="flex-1 relative h-full flex items-center">
          <AnimatePresence mode="popLayout">
            {currentLog && (
              <motion.div
                key={currentLog.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute w-full truncate"
              >
                <span className="text-parchment/40 mr-2">[{currentLog.timestamp.toLocaleTimeString()}]</span>
                <span className="text-cyan font-bold mr-2">[LOG]</span> 
                {currentLog.message}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </footer>
  );
}

export default function CommandLayout({ children }: { children: ReactNode }) {
  return (
    <HudProvider>
      <div className="h-screen w-screen flex flex-col overflow-hidden bg-charcoal text-parchment selection:bg-cyan/30">
        <TopCommandBar />
        <div className="flex-1 flex overflow-hidden relative">
          <LeftNavRail />
          
          {/* Main Map/Content Area */}
          <main className="flex-1 relative overflow-hidden bg-charcoal">
            {children}
            
            {/* Ambient HUD Vignette */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] z-20" />
          </main>
          
          <RightIntelligencePanel />
        </div>
        <BottomSystemFeed />
      </div>
    </HudProvider>
  );
}
