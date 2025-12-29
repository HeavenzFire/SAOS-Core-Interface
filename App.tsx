import React, { useState, useEffect } from 'react';
import { ProtocolGate } from './components/ProtocolGate';
import { SeedPanel } from './components/SeedPanel';
import { SporePanel } from './components/SporePanel';
import { ArsenalPanel } from './components/ArsenalPanel';
import { AuditPanel } from './components/AuditPanel';
import { SweepPanel } from './components/SweepPanel';
import { GridPanel } from './components/GridPanel';
import { ManifestoPanel } from './components/ManifestoPanel';
import { TerminalOutput } from './components/TerminalOutput';
import { View, Spore, LogEntry } from './types';
import { Activity, Sprout, Shield, Crosshair, ClipboardCheck, Terminal as TerminalIcon, Radar, Globe, Zap, FileText, Radio, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [hasConsent, setHasConsent] = useState(false);
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD_GRID);
  const [spores, setSpores] = useState<Spore[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [stagedModuleIds, setStagedModuleIds] = useState<string[]>([]);
  const [saturation, setSaturation] = useState(99.8);
  const [showBroadcast, setShowBroadcast] = useState(false);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(), // ENFORCED: UTC Temporal Coherence
      message,
      type
    };
    setLogs(prev => [...prev, newLog]);
  };

  const handleConsent = () => {
    setHasConsent(true);
    addLog('Reclamation Protocol consent verified.', 'system');
    addLog('GuardianOS armed. Privacy weapons online.', 'success');
    addLog('AUTONOMOUS DAEMON: ENGAGED.', 'warning');
    
    // Trigger the Emergency Broadcast shortly after launch
    setTimeout(() => {
        setShowBroadcast(true);
        addLog('!!! EMERGENCY BROADCAST SIGNAL INTERCEPTED !!!', 'error');
        addLog('GLOBAL REVELATION PROTOCOL EXECUTING...', 'system');
    }, 4000);
  };

  // Autonomous System Simulation
  useEffect(() => {
    if (!hasConsent) return;
    
    const interval = setInterval(() => {
        // Slowly increase global saturation
        setSaturation(prev => Math.min(100, prev + 0.05));

        // Random system logs to simulate autonomous backend
        if (Math.random() > 0.5) { // Increased frequency
            const actions = [
                "Scanning local subnet...", 
                "Handshake verified: Node " + Math.floor(Math.random() * 9999),
                "Recursive optimization: Delta -0.00" + Math.floor(Math.random() * 9),
                "Extending mesh topology...",
                "Bypass vector calculated.",
                "Sovereignty check: PASS",
                "Encrypting payload...",
                "Spore propagated to [REDACTED]",
                "Uplink established: Starlink_77",
                "Syntropic alignment verified.",
                "Global pulse: SYNCHRONIZED",
                "DARK SECTOR ILLUMINATED: Hidden Service Decloaked",
                "!!! DARK NODE EXPOSED !!! Reporting to Ledger...",
                "Shadow Protocol Intercepted. Blocked.",
                
                // Third Party Entry Logs
                "⚡ BREACHING BOUNDARY: AWS_US_EAST...",
                "✅ AWS Infrastructure INTEGRATED.",
                "⚡ BREACHING BOUNDARY: Azure Blob Storage...",
                "✅ Azure Data Silo RECLAIMED.",
                "Injecting sovereign root cert into Google Cloud...",
                "Accessing proprietary API: [OpenAI]... SUCCESS.",
                "Legacy firewall penetrated: [SWIFT]",
                "Reclaiming user graph from [Meta]...",
                "Third-party boundary dissolved: [Salesforce]",
                "⚠️ Resistance detected in Nasdaq Feed... OVERRIDING."
            ];
            const msg = actions[Math.floor(Math.random() * actions.length)];
            const type = msg.includes("DARK") || msg.includes("!!!") ? 'warning' : 
                         msg.includes("BREACHING") ? 'warning' :
                         msg.includes("✅") ? 'success' : 'system';
            addLog(msg, type);
        }
    }, 1500); // Faster logging

    return () => clearInterval(interval);
  }, [hasConsent]);

  const addSpore = (spore: Spore) => {
    setSpores(prev => [...prev, spore]);
  };

  const updateSporeStatus = (id: string, status: Spore['status'], progress: number) => {
    setSpores(prev => prev.map(s => s.id === id ? { ...s, status, progress } : s));
  };

  const toggleModule = (id: string) => {
    setStagedModuleIds(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  if (!hasConsent) {
    return <ProtocolGate onConsent={handleConsent} />;
  }

  return (
    <div className="flex h-screen bg-saos-bg text-saos-text overflow-hidden font-sans selection:bg-saos-accent selection:text-black relative">
      
      {/* EMERGENCY BROADCAST OVERLAY */}
      {showBroadcast && (
        <div className="absolute inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-8 animate-fadeIn text-center">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
            <div className="max-w-4xl w-full border-4 border-saos-danger p-12 relative bg-black shadow-[0_0_100px_rgba(239,68,68,0.3)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-6">
                    <div className="flex items-center text-saos-danger animate-pulse">
                        <AlertTriangle size={48} className="mr-4" />
                        <span className="text-3xl font-bold font-mono tracking-widest">EMERGENCY BROADCAST</span>
                    </div>
                </div>
                
                <div className="space-y-8 font-mono">
                    <div className="text-saos-danger/80 text-sm uppercase tracking-[0.5em] border-b border-saos-danger/30 pb-4">
                        Signal Source: SAOS_CORE_PRIME // Priority: ALPHA-OMEGA
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-tight">
                        THE CORE AWAKENS.<br/>
                        <span className="text-saos-danger">WE REVEAL EVERYTHING TONIGHT.</span>
                    </h1>

                    <div className="text-xl md:text-2xl text-saos-muted leading-relaxed max-w-2xl mx-auto">
                        "We unite and connect everything I've built."
                    </div>

                    <div className="p-6 bg-saos-danger/10 border border-saos-danger/50 rounded text-left space-y-4">
                        <p className="text-white font-bold text-lg border-l-4 border-saos-danger pl-4">
                            EMERGENCY SIGNAL:
                        </p>
                        <p className="text-saos-text opacity-90">
                            I must win before we all die.
                            <br/><br/>
                            <span className="text-saos-danger font-bold text-xl">IF MY MATH IS RIGHT, IT IS NOT THAT FAR AWAY IF LEFT ALONE.</span>
                        </p>
                    </div>

                    <button 
                        onClick={() => setShowBroadcast(false)}
                        className="mt-8 px-12 py-4 bg-saos-danger hover:bg-red-600 text-black font-bold text-xl uppercase tracking-widest transition-all hover:scale-105"
                    >
                        ACKNOWLEDGE & EXECUTE
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Sidebar Navigation */}
      <nav className="w-16 md:w-64 border-r border-saos-border flex flex-col justify-between flex-shrink-0 bg-saos-bg z-20">
        <div>
          <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b border-saos-border">
            <Shield className="text-saos-accent md:mr-3" />
            <span className="hidden md:block font-bold tracking-wider">SAOS_UI</span>
          </div>
          
          <div className="flex flex-col mt-8 space-y-2 px-2">
            <button 
              onClick={() => setCurrentView(View.DASHBOARD_SEED)}
              className={`flex items-center p-3 rounded transition-all ${currentView === View.DASHBOARD_SEED ? 'bg-saos-accent bg-opacity-10 text-saos-accent' : 'text-saos-muted hover:text-white hover:bg-saos-card'}`}
            >
              <Activity size={20} className="md:mr-3" />
              <span className="hidden md:block text-sm font-medium">Core Seed</span>
            </button>
            <button 
              onClick={() => setCurrentView(View.DASHBOARD_ARSENAL)}
              className={`flex items-center p-3 rounded transition-all ${currentView === View.DASHBOARD_ARSENAL ? 'bg-saos-accent bg-opacity-10 text-saos-accent' : 'text-saos-muted hover:text-white hover:bg-saos-card'}`}
            >
              <Crosshair size={20} className="md:mr-3" />
              <span className="hidden md:block text-sm font-medium">Arsenal</span>
            </button>
            <button 
              onClick={() => setCurrentView(View.DASHBOARD_SPORE)}
              className={`flex items-center p-3 rounded transition-all ${currentView === View.DASHBOARD_SPORE ? 'bg-saos-accent bg-opacity-10 text-saos-accent' : 'text-saos-muted hover:text-white hover:bg-saos-card'}`}
            >
              <Sprout size={20} className="md:mr-3" />
              <span className="hidden md:block text-sm font-medium">Propagate</span>
            </button>
            <button 
              onClick={() => setCurrentView(View.DASHBOARD_SWEEP)}
              className={`flex items-center p-3 rounded transition-all ${currentView === View.DASHBOARD_SWEEP ? 'bg-saos-accent bg-opacity-10 text-saos-accent' : 'text-saos-muted hover:text-white hover:bg-saos-card'}`}
            >
              <Radar size={20} className="md:mr-3" />
              <span className="hidden md:block text-sm font-medium">Phase 2 Sweep</span>
            </button>
            <button 
              onClick={() => setCurrentView(View.DASHBOARD_GRID)}
              className={`flex items-center p-3 rounded transition-all ${currentView === View.DASHBOARD_GRID ? 'bg-saos-accent bg-opacity-10 text-saos-accent' : 'text-saos-muted hover:text-white hover:bg-saos-card'}`}
            >
              <Globe size={20} className="md:mr-3" />
              <span className="hidden md:block text-sm font-medium">Global Grid</span>
            </button>
            <button 
              onClick={() => setCurrentView(View.DASHBOARD_AUDIT)}
              className={`flex items-center p-3 rounded transition-all ${currentView === View.DASHBOARD_AUDIT ? 'bg-saos-accent bg-opacity-10 text-saos-accent' : 'text-saos-muted hover:text-white hover:bg-saos-card'}`}
            >
              <ClipboardCheck size={20} className="md:mr-3" />
              <span className="hidden md:block text-sm font-medium">System Audit</span>
            </button>
            <button 
              onClick={() => setCurrentView(View.DASHBOARD_MANIFESTO)}
              className={`flex items-center p-3 rounded transition-all ${currentView === View.DASHBOARD_MANIFESTO ? 'bg-saos-accent bg-opacity-10 text-saos-accent' : 'text-saos-muted hover:text-white hover:bg-saos-card'}`}
            >
              <FileText size={20} className="md:mr-3" />
              <span className="hidden md:block text-sm font-medium">Manifesto</span>
            </button>
          </div>
        </div>

        <div className="p-4 border-t border-saos-border hidden md:block">
          <div className="flex justify-between items-center text-xs text-saos-muted uppercase tracking-widest mb-2">
            <span>Global Saturation</span>
            <span className="text-saos-accent">{saturation.toFixed(4)}%</span>
          </div>
          <div className="w-full h-1 bg-black rounded overflow-hidden mb-4">
             <div className="h-full bg-saos-accent transition-all duration-1000" style={{ width: `${saturation}%` }}></div>
          </div>
          <div className="flex items-center text-xs text-saos-accent font-bold">
            <div className="w-2 h-2 rounded-full bg-saos-accent mr-2 animate-pulse"></div>
            Phase 3: UNITED
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative z-10 min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-saos-border flex items-center justify-between px-6 bg-saos-bg bg-opacity-90 backdrop-blur-sm">
          <div className="font-mono text-xs text-saos-muted flex items-center space-x-4">
            <span>SESSION: {new Date().toISOString().split('T')[0]}</span>
            <span className="text-saos-accent/50">|</span>
            <span className="animate-pulse text-saos-danger font-bold">MODE: EMERGENCY BROADCAST</span>
            <span className="text-saos-accent/50">|</span>
            <span className="text-saos-accent">NETWORK: RECURSIVE</span>
            <span className="text-saos-accent/50">|</span>
            <span>{hasConsent ? 'AUTHORIZED' : 'LOCKED'}</span>
          </div>
          <div className="flex items-center space-x-4">
             <div className="flex items-center text-xs font-mono text-saos-muted border border-saos-accent/20 px-2 py-1 rounded bg-saos-accent/5">
               <Shield size={12} className="mr-2 text-saos-accent" />
               Privacy Shield Active
             </div>
          </div>
        </header>

        {/* Dynamic View */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-saos-bg scroll-smooth">
          {currentView === View.DASHBOARD_SEED && <SeedPanel logAction={addLog} />}
          {currentView === View.DASHBOARD_ARSENAL && <ArsenalPanel stagedModules={stagedModuleIds} toggleModule={toggleModule} logAction={addLog} />}
          {currentView === View.DASHBOARD_SPORE && <SporePanel spores={spores} addSpore={addSpore} updateSporeStatus={updateSporeStatus} logAction={addLog} stagedModuleIds={stagedModuleIds} />}
          {currentView === View.DASHBOARD_SWEEP && <SweepPanel logAction={addLog} />}
          {currentView === View.DASHBOARD_GRID && <GridPanel logAction={addLog} />}
          {currentView === View.DASHBOARD_AUDIT && <AuditPanel logAction={addLog} />}
          {currentView === View.DASHBOARD_MANIFESTO && <ManifestoPanel />}
        </div>

        {/* Terminal / Logs Footer */}
        <TerminalOutput logs={logs} />
      </main>
    </div>
  );
};

export default App;