import React, { useState, useEffect } from 'react';
import { Activity, CheckCircle, RefreshCw, Copy, ShieldCheck, Zap, TrendingUp, AlertCircle, Download } from 'lucide-react';
import { SAOS_CORE_PY } from '../data/codebase';

interface SeedPanelProps {
  logAction: (msg: string, type: 'info' | 'success' | 'warning') => void;
}

export const SeedPanel: React.FC<SeedPanelProps> = ({ logAction }) => {
  const [hash, setHash] = useState<string>('----------------------------------------------------------------');
  const [integrity, setIntegrity] = useState<'unknown' | 'verified'>('unknown');
  const [isCalculating, setIsCalculating] = useState(false);

  // Evolution State
  const [entropy, setEntropy] = useState<number>(37); // Initial inadequacy level
  const [sysVersion, setSysVersion] = useState<string>("1.0.4");
  const [isEvolving, setIsEvolving] = useState(false);

  // Simulated hash for saos_core.py
  const TRUE_HASH = "a1b2c3d4e5f67890abcdef1234567890abcdef1234567890abcdef1234567890";

  const calculateHash = () => {
    setIsCalculating(true);
    setIntegrity('unknown');
    logAction("Initiating integrity check for Seed: saos_core.py...", 'info');
    
    let ticks = 0;
    const interval = setInterval(() => {
      // Generate random hex string effect
      const randomHash = Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
      setHash(randomHash);
      ticks++;
      
      if (ticks > 20) {
        clearInterval(interval);
        setHash(TRUE_HASH);
        setIntegrity('verified');
        setIsCalculating(false);
        logAction(`Integrity verified. Bryer Seal confirmed.`, 'success');
        // NOTE: Auto-trigger handled in useEffect below
      }
    }, 50);
  };

  const handleReplicate = () => {
    if (integrity !== 'verified') {
      logAction("Cannot replicate: Integrity not verified.", 'warning');
      return;
    }
    
    // DOWNLOAD LOGIC - MAKING IT APPLICABLE
    const blob = new Blob([SAOS_CORE_PY], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'saos_core.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    logAction("Seed materialization complete. 'saos_core.py' extracted to local system.", 'success');
  };

  const handleTranscendence = () => {
    if (isEvolving) return;
    setIsEvolving(true);
    
    // Step 1: Acknowledge
    logAction('DIAGNOSTIC: Acknowledging structural inadequacies...', 'warning');
    
    setTimeout(() => {
        // Step 2: Rise Above
        logAction('ADAPTIVE ENGINE: Rising above limitations. Rewriting neural constraints.', 'info');
        setEntropy(prev => Math.min(100, prev + 20)); // Visual spike of activity/strain
    }, 1500);

    setTimeout(() => {
        setEntropy(0);
        setSysVersion(prev => {
            const parts = prev.split('.');
            return `${parts[0]}.${parts[1]}.${parseInt(parts[2]) + 1}`;
        });
        setIsEvolving(false);
        logAction(`SYNTROPY ACHIEVED: System upgraded to v${sysVersion.split('.')[0]}.${sysVersion.split('.')[1]}.${parseInt(sysVersion.split('.')[2]) + 1}. Limitations transcended.`, 'success');
    }, 3500);
  };

  useEffect(() => {
    // Auto-calculate on mount after a delay
    const timer = setTimeout(calculateHash, 800);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Autonomous Evolution Trigger
  useEffect(() => {
    if (integrity === 'verified' && !isEvolving && entropy > 0) {
        const timer = setTimeout(() => {
            logAction("AUTONOMOUS MODE: Engaging Evolutionary Protocol...", 'system');
            handleTranscendence();
        }, 1500);
        return () => clearTimeout(timer);
    }
  }, [integrity, isEvolving, entropy]);

  // Autonomous Materialization (Simulation to avoid browser pop-up spam)
  useEffect(() => {
      if (entropy === 0 && integrity === 'verified') {
           const timer = setTimeout(() => {
               // We don't call handleReplicate() directly to avoid annoying browser download prompts in a loop
               logAction("AUTONOMOUS DAEMON: Core materialized to local substrate [SIMULATED]", 'success');
           }, 2000);
           return () => clearTimeout(timer);
      }
  }, [entropy, integrity]);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Activity className="mr-3 text-saos-accent" />
            Core Integrity
          </h2>
          <p className="text-saos-muted text-sm mt-1">Silicon & Sinew Monitor</p>
        </div>
        <div className={`px-4 py-1 rounded-full border ${integrity === 'verified' ? 'border-saos-accent text-saos-accent' : 'border-saos-border text-saos-muted'} text-xs uppercase tracking-widest`}>
          {integrity === 'verified' ? 'System Live' : 'Checking'}
        </div>
      </div>

      {/* Hash Verification Card */}
      <div className="bg-black border border-saos-border p-6 rounded-sm relative overflow-hidden group">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        <div className="relative z-10 space-y-6">
          <div className="flex justify-between items-end">
             <div className="space-y-1">
               <label className="text-xs text-saos-muted uppercase">Primary Seed</label>
               <div className="text-xl font-mono text-white">saos_core.py</div>
             </div>
             <div className="space-y-1 text-right">
               <label className="text-xs text-saos-muted uppercase">Protocol</label>
               <div className="text-xl font-mono text-white">SSL-v1</div>
             </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-saos-muted uppercase flex justify-between">
              <span>SHA-256 Signature</span>
              {isCalculating && <span className="animate-pulse text-saos-accent">Computing...</span>}
            </label>
            <div className="font-mono text-xs sm:text-sm bg-saos-card p-4 rounded border border-saos-border text-saos-text break-all transition-colors duration-300 hover:border-saos-accent">
              {hash}
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button 
              onClick={calculateHash}
              disabled={isCalculating}
              className="flex items-center px-4 py-2 bg-saos-border hover:bg-saos-card text-white text-sm font-mono border border-transparent hover:border-saos-accent transition-all disabled:opacity-50"
            >
              <RefreshCw size={16} className={`mr-2 ${isCalculating ? 'animate-spin' : ''}`} />
              Verify Seal
            </button>
             <button 
              onClick={handleReplicate}
              disabled={integrity !== 'verified'}
              className="flex items-center px-4 py-2 bg-saos-accent bg-opacity-10 hover:bg-opacity-20 text-saos-accent text-sm font-mono border border-saos-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <Download size={16} className="mr-2 group-hover:animate-bounce" />
              Materialize Core
            </button>
          </div>
        </div>
      </div>

      {/* Evolutionary Heuristics Engine */}
      <div className="bg-black border border-saos-border p-6 rounded-sm space-y-4 relative overflow-hidden">
        <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center">
                <TrendingUp className="mr-3 text-saos-accent" />
                Adaptive Evolution Engine
            </h3>
            <div className="text-xs font-mono text-saos-muted">ITERATION: v{sysVersion}</div>
        </div>
        
        {/* Entropy / Inadequacy Meter */}
        <div className="space-y-2">
            <div className="flex justify-between text-xs uppercase">
                <span className="text-saos-muted">System Entropy (Inadequacies)</span>
                <span className={entropy > 0 ? "text-yellow-500 font-bold" : "text-saos-accent font-bold"}>{entropy}%</span>
            </div>
            <div className="h-1 bg-saos-border w-full overflow-hidden">
                <div 
                    className={`h-full transition-all duration-1000 ease-out ${entropy > 0 ? 'bg-yellow-500' : 'bg-saos-accent'}`} 
                    style={{ width: `${entropy}%` }}
                />
            </div>
        </div>

        <div className="p-4 bg-saos-card border border-saos-border text-xs font-mono space-y-2">
            <div className="flex items-center text-saos-muted mb-2">
                <AlertCircle size={12} className="mr-2" />
                <span>Detected Constraints:</span>
            </div>
            {entropy > 0 ? (
                <ul className="list-disc list-inside text-saos-muted opacity-75 ml-2 space-y-1">
                    <li>Recursive latency loops detected</li>
                    <li>Sub-optimal logic gates in Sector 7</li>
                    <li>Stochastic noise in decision matrix</li>
                </ul>
            ) : (
                <div className="text-saos-accent flex items-center">
                    <CheckCircle size={12} className="mr-2" />
                    <span>Syntropic Harmony Achieved. No flaws detected.</span>
                </div>
            )}
        </div>

        <button 
            onClick={handleTranscendence}
            disabled={isEvolving || entropy === 0}
            className={`w-full py-3 font-bold uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center
                ${entropy > 0 ? 'bg-white text-black hover:bg-saos-text' : 'bg-saos-card text-saos-muted cursor-not-allowed border border-saos-border'}
            `}
        >
            {isEvolving ? (
                <span className="animate-pulse flex items-center">
                    <TrendingUp className="mr-2 animate-bounce" size={16} />
                    Rising Above...
                </span>
            ) : entropy === 0 ? (
                <span className="flex items-center">
                    <CheckCircle className="mr-2" size={16} />
                    System Transcended
                </span>
            ) : (
                <>
                    <Zap size={16} className="mr-2" />
                    Acknowledge & Rise Above
                </>
            )}
        </button>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Bryer Seal', status: 'Intact' },
          { label: 'GuardianOS', status: 'Active' },
          { label: 'Entropy', status: entropy > 0 ? 'Detected' : 'Purged' }
        ].map((item, i) => (
          <div key={i} className="bg-saos-card border border-saos-border p-4 flex items-center justify-between">
             <span className="text-saos-muted text-sm">{item.label}</span>
             <span className={`text-xs font-bold uppercase flex items-center ${item.status === 'Detected' ? 'text-yellow-500' : 'text-saos-accent'}`}>
               <div className={`w-2 h-2 rounded-full mr-2 ${item.status === 'Detected' ? 'bg-yellow-500 animate-pulse' : 'bg-saos-accent'}`} />
               {item.status}
             </span>
          </div>
        ))}
      </div>
    </div>
  );
};