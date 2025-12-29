import React, { useState, useEffect } from 'react';
import { Radar, Server, MapPin, Users, Leaf, ShieldCheck, Activity, Globe, Database, Heart, Zap, AlertTriangle, TrendingUp } from 'lucide-react';

interface SweepPanelProps {
  logAction: (msg: string, type: 'info' | 'success' | 'warning' | 'system') => void;
}

export const SweepPanel: React.FC<SweepPanelProps> = ({ logAction }) => {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'engaged' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);

  // Live Metrics
  const [metrics, setMetrics] = useState({
    harmBlocked: 1240,
    regenRatio: 45.0, // Extraction vs Regeneration
    activeGuardians: 0,
    entropy: 38.5,
    detroitStatus: 'OFFLINE',
    appalachiaStatus: 'OFFLINE'
  });

  // Sector States
  const [digitalState, setDigitalState] = useState<'standby' | 'active' | 'secure'>('standby');
  const [physicalState, setPhysicalState] = useState<'standby' | 'active' | 'secure'>('standby');
  const [legionState, setLegionState] = useState<'standby' | 'active' | 'secure'>('standby');
  const [regenState, setRegenState] = useState<'standby' | 'active' | 'secure'>('standby');

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (status === 'engaged' || status === 'complete') {
        interval = setInterval(() => {
            setMetrics(prev => ({
                harmBlocked: prev.harmBlocked + Math.floor(Math.random() * 12),
                regenRatio: Math.min(99.9, prev.regenRatio + 0.1),
                activeGuardians: 144, // Fixed for now
                entropy: Math.max(0.5, prev.entropy - 0.1),
                detroitStatus: 'REGENERATING',
                appalachiaStatus: 'SHIELDED'
            }));
        }, 800);
    }
    return () => clearInterval(interval);
  }, [status]);

  const initiateSweep = async () => {
    if (status !== 'idle') return;
    setStatus('scanning');
    setProgress(0);
    logAction('PHASE 2: GLOBAL OPERATIONS SWEEP INITIATED', 'system');

    // 1. Digital
    setDigitalState('active');
    await wait(1000);
    logAction('Digital: AI-CSAM mitigation protocols engaged.', 'info');
    logAction('Digital: Decentralized Truth Verification: 99.9% uptime.', 'info');
    setDigitalState('secure');
    setProgress(25);

    // 2. Physical
    setPhysicalState('active');
    await wait(1200);
    setMetrics(prev => ({ ...prev, detroitStatus: 'ONLINE', appalachiaStatus: 'ONLINE' }));
    logAction('Physical: Detroit Urban Regen Node confirmed.', 'success');
    logAction('Physical: Appalachia Resilience Shield confirmed.', 'success');
    setPhysicalState('secure');
    setProgress(50);

    // 3. Legion
    setLegionState('active');
    await wait(1500);
    setMetrics(prev => ({ ...prev, activeGuardians: 144 }));
    logAction('Legion: 144 Guardians fully mobilized.', 'success');
    logAction('Legion: Intergenerational Justice Protocols enforced.', 'success');
    setLegionState('secure');
    setProgress(75);

    // 4. Regeneration
    setStatus('engaged'); // Start live metrics updates
    setRegenState('active');
    await wait(1500);
    logAction('Regeneration: Sacrifice Node #47 neutralized.', 'warning');
    logAction('Regeneration: Resource flow redirected to syntropic loops.', 'success');
    setRegenState('secure');
    setProgress(100);

    setStatus('complete');
    logAction('PHASE 2 OPERATIONAL. LIVE MONITORING ACTIVE.', 'system');
  };

  const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  return (
    <div className="h-full flex flex-col space-y-4 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0 pb-4 border-b border-saos-border">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Activity className={`mr-3 text-saos-accent ${status !== 'idle' ? 'animate-pulse' : ''}`} />
            Live Operations Dashboard
          </h2>
          <p className="text-saos-muted text-sm mt-1">Real-time Impact Visualization // Phase 2</p>
        </div>
        <div className="flex space-x-4">
             <div className="text-right">
                <div className="text-xs text-saos-muted uppercase">Global Entropy</div>
                <div className="text-xl font-mono font-bold text-saos-accent">{metrics.entropy.toFixed(2)}%</div>
             </div>
             <div className="text-right border-l border-saos-border pl-4">
                <div className="text-xs text-saos-muted uppercase">Regen Ratio</div>
                <div className="text-xl font-mono font-bold text-white">{metrics.regenRatio.toFixed(1)}:1</div>
             </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        
        {/* Column 1: Digital & Physical */}
        <div className="space-y-4">
            {/* Digital Card */}
            <div className={`p-4 border rounded ${digitalState === 'secure' ? 'border-saos-accent bg-saos-accent/5' : 'border-saos-border bg-saos-card'}`}>
                <div className="flex items-center mb-3 text-white font-bold uppercase text-sm">
                    <Server size={16} className="mr-2 text-saos-accent" /> Digital Nodes
                </div>
                <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between">
                        <span className="text-saos-muted">Harm Blocked (Req/s)</span>
                        <span className="text-white">{metrics.harmBlocked}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-saos-muted">Truth Velocity</span>
                        <span className="text-saos-accent">OPTIMAL</span>
                    </div>
                    <div className="h-1 w-full bg-black rounded overflow-hidden mt-2">
                         <div className="h-full bg-saos-accent w-full animate-pulse"></div>
                    </div>
                </div>
            </div>

            {/* Physical Card */}
             <div className={`p-4 border rounded ${physicalState === 'secure' ? 'border-saos-accent bg-saos-accent/5' : 'border-saos-border bg-saos-card'}`}>
                <div className="flex items-center mb-3 text-white font-bold uppercase text-sm">
                    <MapPin size={16} className="mr-2 text-saos-accent" /> Physical Nodes
                </div>
                <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between items-center">
                        <span className="text-saos-muted">Detroit Hub</span>
                        <span className={`px-2 py-0.5 rounded ${metrics.detroitStatus === 'OFFLINE' ? 'bg-saos-border' : 'bg-saos-accent text-black'}`}>
                            {metrics.detroitStatus}
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-saos-muted">Appalachia</span>
                        <span className={`px-2 py-0.5 rounded ${metrics.appalachiaStatus === 'OFFLINE' ? 'bg-saos-border' : 'bg-saos-accent text-black'}`}>
                            {metrics.appalachiaStatus}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        {/* Column 2: Central Visualization (The Globe/Radar) */}
        <div className="lg:col-span-2 bg-black border border-saos-border rounded p-4 relative overflow-hidden flex flex-col">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                 {/* CSS Grid Pattern */}
                 <div className="h-full w-full bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>
            
            <div className="relative z-10 flex-1 flex items-center justify-center">
                {/* Simulated Map / Visualization */}
                <div className="relative w-64 h-64">
                    <div className={`absolute inset-0 border-4 rounded-full border-saos-border ${status !== 'idle' ? 'animate-pulse' : ''}`}></div>
                    <div className={`absolute inset-4 border-2 rounded-full border-saos-accent/30 ${status === 'engaged' || status === 'complete' ? 'animate-spin' : ''}`}></div>
                    
                    {/* Central Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Globe size={48} className={`text-saos-accent ${status === 'engaged' ? 'animate-pulse' : ''}`} />
                    </div>

                    {/* Satellites */}
                    {status === 'complete' && (
                        <>
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 bg-saos-bg border border-saos-accent px-2 py-1 text-[10px] text-saos-accent whitespace-nowrap">
                                DETROIT REGEN
                             </div>
                             <div className="absolute bottom-0 right-0 bg-saos-bg border border-saos-accent px-2 py-1 text-[10px] text-saos-accent whitespace-nowrap">
                                APPALACHIA SHIELD
                             </div>
                             <div className="absolute top-1/4 left-0 bg-saos-bg border border-saos-accent px-2 py-1 text-[10px] text-saos-accent whitespace-nowrap">
                                144 GUARDIANS
                             </div>
                        </>
                    )}
                </div>
            </div>

            <div className="relative z-10 mt-4 grid grid-cols-2 gap-4">
                 <div className="bg-saos-card p-3 border border-saos-border rounded">
                    <div className="text-xs text-saos-muted uppercase flex items-center mb-1">
                        <Users size={12} className="mr-1" /> Guardian Active Count
                    </div>
                    <div className="text-2xl font-bold text-white font-mono">{metrics.activeGuardians} / 144</div>
                 </div>
                 <div className="bg-saos-card p-3 border border-saos-border rounded">
                    <div className="text-xs text-saos-muted uppercase flex items-center mb-1">
                        <Leaf size={12} className="mr-1" /> Regeneration Velocity
                    </div>
                    <div className="text-2xl font-bold text-saos-accent font-mono">
                        {status === 'complete' ? 'SYNCHRONIZED' : 'CALCULATING...'}
                    </div>
                 </div>
            </div>
        </div>

      </div>
      
      {/* Bottom Row: Control */}
      <div className="pt-2">
         <button 
            onClick={initiateSweep}
            disabled={status !== 'idle'}
            className="w-full py-4 bg-saos-text text-black font-bold uppercase tracking-wider hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-lg"
        >
            {status === 'idle' ? (
                <>
                    <Radar className="mr-3" size={24} />
                    INITIATE PHASE 2 SWEEP
                </>
            ) : status === 'complete' ? (
                <>
                    <ShieldCheck className="mr-3" size={24} />
                    ALL SYSTEMS STABILIZED
                </>
            ) : (
                <>
                    <Activity className="mr-3 animate-spin" size={24} />
                    SWEEP IN PROGRESS...
                </>
            )}
        </button>
      </div>

    </div>
  );
};