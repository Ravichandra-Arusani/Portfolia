"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GitBranch, Link as LucideLink, Mail, MessageSquare, Send } from "lucide-react";
import { useHud } from "@/components/HudProvider";

export default function DiplomacyPage() {
  const { addLog } = useHud();

  const [form, setForm] = useState({ callsign: "", email: "", subject: "", message: "" });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [transmitState, setTransmitState] = useState<'idle' | 'transmitting' | 'sent'>('idle');

  useEffect(() => {
    addLog(`[NAV] ACCESSED DIPLOMACY — CHANNEL OPEN`);
  }, []);

  const handleFocus = (field: string) => {
    setFocusedField(field);
    addLog(`[COM] FIELD ACTIVE → ${field.toUpperCase()}`);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.callsign.trim()) newErrors.callsign = "⚠ CALLSIGN REQUIRED";
    if (!form.email.trim()) newErrors.email = "⚠ FREQUENCY (EMAIL) REQUIRED";
    if (!form.message.trim()) newErrors.message = "⚠ SIGNAL BODY REQUIRED";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTransmit = () => {
    if (!validate()) return;
    
    setTransmitState('transmitting');
    setTimeout(() => {
      window.location.href = `mailto:aravichandraprakash06@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent("From: " + form.callsign + "\nEmail: " + form.email + "\n\n" + form.message)}`;
      setTransmitState('sent');
      addLog(`[COM] TRANSMISSION DISPATCHED → ${form.callsign}`);
      
      setTimeout(() => {
        setTransmitState('idle');
      }, 3000);
    }, 1200);
  };

  const hasContentInFocus = focusedField && form[focusedField as keyof typeof form]?.trim().length > 0;

  const renderInput = (id: string, label: string, sub: string, placeholder: string, type: string = "text") => {
    const isTextarea = type === "textarea";
    const error = errors[id];

    return (
      <div className="flex flex-col mb-4">
        <div className="flex flex-col mb-1">
          <label className="font-heading text-[8px] text-[#3a5a40] tracking-[0.15em] uppercase">{label}</label>
          <span className="text-[7px] text-[#2a4a30] italic" style={{ fontFamily: 'var(--font-im-fell-english)' }}>{sub}</span>
        </div>
        
        {isTextarea ? (
          <textarea
            value={form[id as keyof typeof form]}
            onChange={(e) => setForm(f => ({ ...f, [id]: e.target.value }))}
            onFocus={() => handleFocus(id)}
            onBlur={() => setFocusedField(null)}
            placeholder={placeholder}
            rows={5}
            className="w-full bg-transparent border border-[rgba(0,180,100,0.15)] text-[11px] font-mono text-[#8ab8a0] p-2 outline-none resize-y transition-all focus:border-[rgba(0,220,120,0.4)] custom-scrollbar"
          />
        ) : (
          <input
            type={type}
            value={form[id as keyof typeof form]}
            onChange={(e) => setForm(f => ({ ...f, [id]: e.target.value }))}
            onFocus={() => handleFocus(id)}
            onBlur={() => setFocusedField(null)}
            placeholder={placeholder}
            className="w-full bg-transparent border-b border-[rgba(0,180,100,0.2)] text-[11px] font-mono text-[#8ab8a0] py-[6px] outline-none transition-all focus:border-b-[rgba(0,220,120,0.5)] focus:shadow-[0_2px_8px_rgba(0,200,100,0.06)]"
          />
        )}
        
        {error && <span className="font-mono text-[8px] text-[#aa3030] mt-1">{error}</span>}
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#0a0c0b] overflow-hidden">
      {/* Header */}
      <div className="w-full border-b border-[rgba(0,180,100,0.08)] px-4 md:px-6 py-4 flex justify-between items-end flex-wrap gap-4 shrink-0">
        <div className="flex flex-col gap-1">
          <span className="font-heading text-[10px] text-[#3a5a40] tracking-[0.25em]">[DIPLOMACY]</span>
          <span className="font-mono text-[7px] text-[#2a4a30] uppercase">OPEN CHANNEL — TRANSMISSION TERMINAL</span>
        </div>
        <div className="font-mono text-[8px] text-[#00cc70] bg-[rgba(0,170,96,0.1)] border border-[rgba(0,170,96,0.25)] px-[8px] py-[3px] flex items-center gap-2">
          <span className="animate-pulse w-[6px] h-[6px] rounded-full bg-[#00cc70]"></span> ● CHANNEL OPEN
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-y-auto overflow-x-hidden hide-scrollbar">
        
        {/* Left Column — Transmission Composer */}
        <motion.div 
          className="w-full md:w-[55%] p-4 md:p-6 md:border-r border-[rgba(0,180,100,0.08)] flex flex-col"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <div className="mb-6 flex flex-col gap-2">
            <h2 className="font-mono text-[8px] text-[#2a4a30]">BROADCAST TERMINAL — OUTGOING SIGNAL</h2>
            <div className="flex flex-wrap gap-2">
              <span className="font-mono text-[7px] text-[#3a5a40] border border-[rgba(0,180,100,0.12)] px-[6px] py-[1px]">[ENC: ON]</span>
              <span className="font-mono text-[7px] text-[#3a5a40] border border-[rgba(0,180,100,0.12)] px-[6px] py-[1px]">[FREQ: SECURE]</span>
              <span className="font-mono text-[7px] text-[#3a5a40] border border-[rgba(0,180,100,0.12)] px-[6px] py-[1px]">[STATUS: READY]</span>
            </div>
            {hasContentInFocus && (
              <span className="font-mono text-[8px] text-[#00cc70] animate-pulse mt-1">▋ SIGNAL ACTIVE</span>
            )}
          </div>

          <div className="flex-1 flex flex-col">
            {renderInput("callsign", "CALLSIGN", "your name", "Operative name...")}
            {renderInput("email", "FREQUENCY", "your email", "transmission.address@domain.com", "email")}
            {renderInput("subject", "SUBJECT", "transmission subject", "Re: Mission briefing...")}
            {renderInput("message", "SIGNAL BODY", "your message", "Enter transmission content...", "textarea")}

            <button
              onClick={handleTransmit}
              disabled={transmitState !== 'idle'}
              className="mt-4 w-full bg-transparent border transition-all duration-200 py-[12px] flex items-center justify-center gap-2 group"
              style={{
                borderColor: transmitState === 'sent' ? '#00cc70' : 'rgba(0,180,100,0.3)',
              }}
            >
              <style dangerouslySetInnerHTML={{__html: `
                .group:hover:not(:disabled) {
                  background-color: rgba(0,180,100,0.06);
                  border-color: rgba(0,220,120,0.5) !important;
                }
                .group:hover:not(:disabled) span, .group:hover:not(:disabled) svg {
                  color: #00cc70 !important;
                }
              `}} />
              
              {transmitState === 'idle' && (
                <>
                  <Send size={14} className="text-[#5a9a6a] transition-colors" />
                  <span className="font-heading text-[11px] text-[#5a9a6a] tracking-[0.2em] transition-colors">[ TRANSMIT SIGNAL ]</span>
                </>
              )}
              {transmitState === 'transmitting' && (
                <span className="font-heading text-[11px] text-[#5a9a6a] tracking-[0.2em] animate-pulse opacity-70">[ TRANSMITTING... ]</span>
              )}
              {transmitState === 'sent' && (
                <span className="font-heading text-[11px] text-[#00cc70] tracking-[0.2em]">[ SIGNAL SENT — CHANNEL OPEN ]</span>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right Column — Channel Directory */}
        <motion.div 
          className="w-full md:w-[45%] p-4 md:p-6 flex flex-col"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
        >
          <div className="mb-6">
            <h2 className="font-mono text-[8px] text-[#2a4a30] tracking-[0.2em]">[OPEN CHANNELS]</h2>
            <p className="text-[9px] text-[#2a4a30] italic mt-1" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
              Direct frequency links — no encryption required.
            </p>
          </div>

          <div className="flex flex-col mb-8">
            {[
              { id: 'github', name: 'Github', handle: '@Ravichandra-Arusani', icon: GitBranch, url: 'https://github.com/Ravichandra-Arusani' },
              { id: 'linkedin', name: 'LinkedIn', handle: '@ravi-chandra', icon: LucideLink, url: 'https://www.linkedin.com/in/ravi-chandra-10893b409/' },
              { id: 'email', name: 'Email', handle: 'aravichandraprakash06@gmail.com', icon: Mail, url: 'mailto:aravichandraprakash06@gmail.com', self: true },
            ].map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target={channel.self ? "_self" : "_blank"}
                rel="noreferrer"
                className="group flex items-center justify-between py-[10px] border-b border-[rgba(0,180,100,0.06)] hover:bg-[rgba(0,180,100,0.04)] transition-colors px-2 -mx-2"
              >
                <div className="flex items-center gap-3">
                  <channel.icon size={16} className="text-[rgba(0,180,100,0.5)] group-hover:text-[#00cc70] transition-colors" />
                  <div className="flex flex-col">
                    <span className="font-heading text-[10px] text-[#5a8a6a] tracking-[0.1em] group-hover:text-[#8ab8a0] transition-colors">{channel.name}</span>
                    <span className="font-mono text-[9px] text-[#3a6a45]">{channel.handle}</span>
                  </div>
                </div>
                <span className="font-heading text-[8px] text-[#3a5a40] border border-[rgba(0,180,100,0.15)] px-[6px] py-[2px] tracking-widest group-hover:text-[#5a9a6a] group-hover:border-[rgba(0,180,100,0.3)] transition-colors">
                  [ OPEN ]
                </span>
              </a>
            ))}
          </div>

          <div className="hidden sm:block font-mono text-[8px] text-[#2a4a30] mb-8 whitespace-pre leading-[1.6]">
{`┌─────────────────────────┐
│  SIGNAL STATUS          │
│  ────────────────       │
│  UPTIME    ██████ `}<span className="text-[#00cc70]"><span className="animate-pulse">●</span> ONLINE</span>{`│
│  LATENCY   < 24HRS      │
│  RESPONSE  GUARANTEED   │
│  ENCRYPT   ACTIVE       │
└─────────────────────────┘`}
          </div>

          <div className="mt-auto border border-[rgba(0,180,100,0.12)] p-[10px_14px]">
            <div className="font-heading text-[8px] text-[#3a5a40] tracking-[0.2em] mb-1">[ CURRENTLY AVAILABLE FOR ]</div>
            <div className="text-[9px] text-[#4a7a58] italic" style={{ fontFamily: 'var(--font-im-fell-english)' }}>
              Available for freelance & internships
            </div>
          </div>

        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 180, 100, 0.2);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 180, 100, 0.4);
        }
      `}} />
    </div>
  );
}
