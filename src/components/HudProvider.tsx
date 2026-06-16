"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";

type LogEntry = {
  id: string;
  message: string;
  timestamp: Date;
};

type HudContextType = {
  logs: LogEntry[];
  addLog: (message: string) => void;
  rightPanelContent: ReactNode | null;
  setRightPanelContent: (content: ReactNode | null) => void;
};

const HudContext = createContext<HudContextType | undefined>(undefined);

export function HudProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "init", message: "COMMAND INTERFACE INITIALIZED.", timestamp: new Date() }
  ]);
  const [rightPanelContent, setRightPanelContent] = useState<ReactNode | null>(null);

  const addLog = useCallback((message: string) => {
    setLogs((prev) => [...prev, { id: Date.now().toString(), message, timestamp: new Date() }].slice(-10));
  }, []);

  return (
    <HudContext.Provider value={{ logs, addLog, rightPanelContent, setRightPanelContent }}>
      {children}
    </HudContext.Provider>
  );
}

export function useHud() {
  const context = useContext(HudContext);
  if (context === undefined) {
    throw new Error("useHud must be used within a HudProvider");
  }
  return context;
}
