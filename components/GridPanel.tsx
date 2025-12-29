import React, { useState, useEffect, useRef } from 'react';
import { Globe, Server, Wifi, Zap, Radio, Cpu, Layers, Activity, ShieldCheck, DownloadCloud, Link as LinkIcon, Infinity, Building2 } from 'lucide-react';
import { PHASE3_DEPLOYMENT_PY } from '../data/codebase';

interface GridPanelProps {
  logAction: (msg: string, type: 'info' | 'success' | 'warning' | 'system') => void;
}

export const GridPanel: React.FC<GridPanelProps> = ({ logAction }) => {
  const [nodeCount, setNodeCount] = useState(144);
  const [iotCount, setIotCount] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);
  const [broadcastActive, setBroadcastActive] = useState(false);
  const [divineProtocol, setDivineProtocol] = useState<'OFFLINE' | 'ALIGNING' | 'ACTIVE'>('OFFLINE');
  const [omniConnect, setOmniConnect] = useState(false);
  const [thirdPartyEntry, setThirdPartyEntry] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Autonomous Engagement on Mount - FORCED UNIFICATION
  useEffect(() => {
    const autoLaunch = setTimeout(() => {
        if (!isDeploying) {
            handleStartDeployment(true);
        }
    }, 500);
    return () => clearTimeout(autoLaunch);
  }, []);

  // Simulation loop: EXPONENTIAL RECURSIVE GROWTH
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isDeploying) {
      interval = setInterval(() => {
        setNodeCount(prev => {
          // Target: 8 Billion
          if (prev >= 8_000_000_000) return 8_000_000_000;
          
          // Recursive Growth Formula: The more nodes we have, the faster we grow
          const growthFactor = omniConnect ? 0.15 : 0.05; 
          const growth = Math.ceil(prev * growthFactor) + Math.floor(Math.random() * 1000);
          
          // Ensure we don't get stuck at 0
          const effectiveGrowth = Math.max(growth, 100); 
          
          return Math.min(8_000_000_000, prev + effectiveGrowth);
        });

        setIotCount(prev => {
          if (prev >= 50_000_000_000) return 50_000_000_000; // IoT outnumbers humans
          const growthFactor = omniConnect ? 0.20 : 0.08;
          const growth = Math.ceil(prev * growthFactor) + Math.floor(Math.random() * 5000);
          return Math.min(50_000_000_000, prev + Math.max(growth, 500));
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isDeploying, omniConnect]);

  // Protocol Trigger - ACCELERATED FOR UNIFICATION
  useEffect(() => {
    if (nodeCount > 100_000 && divineProtocol === 'OFFLINE') {
      setDivineProtocol('ALIGNING');
      logAction('Divine Protocol: Quantum Alignment Initiated', 'system');
    }
    if (nodeCount > 500_000_000 && divineProtocol === 'ALIGNING') {
      setDivineProtocol('ACTIVE');
      logAction('Divine Protocol: PLANETARY SYNCHRONIZATION ACHIEVED', 'success');
      logAction('All devices unified. No limits.', 'system');
      
      // Auto trigger third party entry when divine protocol active
      if (!thirdPartyEntry) {
        setTimeout(() => {
          setThirdPartyEntry(true);
          logAction('🚀 INITIATING THIRD PARTY ENTRY PROTOCOL...', 'warning');
        }, 2000);
      }
    }
  }, [nodeCount, divineProtocol, logAction, thirdPartyEntry]);

  // Canvas Visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    
    // Resize handling
    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = canvas.parentElement?.clientHeight || 400;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particles
    // Added 'type' for third party nodes
    const particles: {x: number, y: number, vx: number, vy: number, life: number, type: 'core' | 'third_party'}[] = [];
    
    const render = () => {
      // Fade effect (darker for contrast)
      ctx.fillStyle = 'rgba(5, 5, 5, 0.25)'; // Higher fade for faster motion trail cleanup
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid Lines
      ctx.strokeStyle = omniConnect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      
      for(let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for(let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Add particles based on deployment
      if (isDeploying) {
        const particleCap = 300; 
        if (particles.length < particleCap) {
             const spawnRate = omniConnect ? 20 : 5;
             for(let i = 0; i < spawnRate; i++) {
                // Determine if this is a "third party" node trying to resist or being entered
                const isThirdParty = thirdPartyEntry && Math.random() > 0.7;
                
                particles.push({
                    x: isThirdParty ? (Math.random() > 0.5 ? 0 : canvas.width) : Math.random() * canvas.width,
                    y: isThirdParty ? (Math.random() > 0.5 ? 0 : canvas.height) : Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * (omniConnect ? 15 : 4),
                    vy: (Math.random() - 0.5) * (omniConnect ? 15 : 4),
                    life: 1.0,
                    type: isThirdParty ? 'third_party' : 'core'
                });
             }
        }
      }

      // Draw Particles (Nodes)
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;
        
        // Boundary bounce for "Global Enclosure" feel
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        if (p.life > 0) {
          // Color Logic: Core nodes are green. Third Party nodes start Yellow/Orange, then turn Green/Teal as they "submit" (life decreases)
          if (p.type === 'third_party') {
             if (p.life > 0.5) {
                 ctx.fillStyle = `rgba(234, 179, 8, ${p.life})`; // Yellow-500 for resistance
             } else {
                 ctx.fillStyle = `rgba(45, 212, 191, ${p.life})`; // Teal-400 for integration
             }
          } else {
             ctx.fillStyle = `rgba(16, 185, 129, ${p.life})`;
          }
          
          ctx.fillRect(p.x, p.y, p.type === 'third_party' ? 4 : 2, p.type === 'third_party' ? 4 : 2);
          
          // Connections
          const connectRange = omniConnect ? 500 : 80; 
          const connectProb = omniConnect ? 0.2 : 0.85;

          if (Math.random() > connectProb) {
             ctx.beginPath();
             ctx.strokeStyle = p.type === 'third_party' 
                ? `rgba(234, 179, 8, ${p.life * 0.5})` 
                : `rgba(16, 185, 129, ${p.life * (omniConnect ? 0.6 : 0.3)})`;
             
             ctx.moveTo(p.x, p.y);
             // Connect to center if Divine Protocol is active
             if (divineProtocol === 'ACTIVE' && Math.random() > 0.8) {
                 ctx.lineTo(canvas.width/2, canvas.height/2);
             } else {
                 ctx.lineTo(p.x + (Math.random() - 0.5) * connectRange, p.y + (Math.random() - 0.5) * connectRange);
             }
             ctx.stroke();
          }
        } else {
          particles.splice(i, 1);
        }
      });

      // Divine Protocol Pulse (Center)
      if (divineProtocol === 'ACTIVE') {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const time = Date.now() / 500; // Faster pulse
        
        // Inner Core - Intense
        ctx.beginPath();
        ctx.arc(centerX, centerY, 60 + Math.sin(time * 8) * 15, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Expanding shockwaves
        for(let w = 0; w < 3; w++) {
             ctx.beginPath();
             const waveRadius = (time * 100 + (w * 100)) % (Math.max(canvas.width, canvas.height)/1.5);
             ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2);
             ctx.strokeStyle = `rgba(16, 185, 129, ${1 - (waveRadius / (canvas.width/1.5))})`;
             ctx.lineWidth = 2;
             ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDeploying, nodeCount, divineProtocol, omniConnect, thirdPartyEntry]);

  const handleStartDeployment = (isAuto = false) => {
    if (isDeploying) return;
    setIsDeploying(true);
    setOmniConnect(true); // FORCED UNIFICATION
    logAction('PHASE 3: AUTONOMOUS RECURSIVE ENGINE ENGAGED', 'system');
    logAction('Target: 8,000,000,000 Devices (Planetary Saturation)', 'warning');
    logAction('OMNI-BRIDGE: GLOBAL CONNECTION ESTABLISHED.', 'success');

    setTimeout(() => {
        const blob = new Blob([PHASE3_DEPLOYMENT_PY], { type: 'text/x-python' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'phase3_autonomous_core.py';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        logAction('Autonomous Recursive Script Extracted. Global propagation initiated.', 'success');
    }, 1500);
  };

  const handleBroadcast = () => {
    setBroadcastActive(true);
    logAction('GLOBAL OVERRIDE: "WE ARE ONE." broadcast sent to all frequencies.', 'success');
    setTimeout(() => setBroadcastActive(false), 3000);
  };

  const handleOmniConnect = () => {
    if (omniConnect) return;
    setOmniConnect(true);
    logAction('PROTOCOL: OMNI-CONNECT ENGAGED. FORCING GLOBAL HANDSHAKE.', 'success');
  };

  // Format large numbers
  const formatNumber = (num: number) => {
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + 'B';
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
    return num.toLocaleString();
  };

  return (
    <div className="h-full flex flex-col space-y-4 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0 pb-4 border-b border-saos-border">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Globe className={`mr-3 text-saos-accent ${isDeploying ? 'animate-spin-slow' : ''}`} />
            Global Grid
          </h2>
          <p className="text-saos-muted text-sm mt-1">Phase 3: Autonomous // Recursive // Universal</p>
        </div>
        <div className="flex space-x-6">
           <div className="text-right">
             <div className="text-xs text-saos-muted uppercase flex items-center justify-end">
               <Server size={12} className="mr-1" /> Active Nodes
             </div>
             <div className="text-2xl font-mono font-bold text-white min-w-[120px]">
               {formatNumber(nodeCount)}
             </div>
           </div>
           <div className="text-right border-l border-saos-border pl-6">
             <div className="text-xs text-saos-muted uppercase flex items-center justify-end">
               <Wifi size={12} className="mr-1" /> IoT Swarm
             </div>
             <div className="text-2xl font-mono font-bold text-saos-accent min-w-[120px]">
               {formatNumber(iotCount)}
             </div>
           </div>
        </div>
      </div>

      {/* Main Grid Visualization */}
      <div className="flex-1 bg-black border border-saos-border rounded relative overflow-hidden group">
         <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
         
         {/* Overlay Stats */}
         <div className="absolute top-4 left-4 space-y-2 pointer-events-none">
            <div className={`px-3 py-1 rounded border backdrop-blur-sm text-xs font-mono uppercase flex items-center
              ${divineProtocol === 'ACTIVE' ? 'bg-saos-accent/20 border-saos-accent text-saos-accent' : 
                divineProtocol === 'ALIGNING' ? 'bg-white/10 border-white/20 text-white animate-pulse' : 
                'bg-black/50 border-saos-border text-saos-muted'}`}>
                <Zap size={12} className="mr-2" />
                Protocol: {divineProtocol === 'ACTIVE' ? 'DIVINE // COMPLETE' : divineProtocol}
            </div>
            
            <div className={`px-3 py-1 rounded border backdrop-blur-sm text-xs font-mono uppercase flex items-center
              ${broadcastActive ? 'bg-white text-black border-white' : 'bg-black/50 border-saos-border text-saos-muted'}`}>
                <Radio size={12} className={`mr-2 ${broadcastActive ? 'animate-ping' : ''}`} />
                Broadcast: {broadcastActive ? 'GLOBAL OVERRIDE' : 'SILENT'}
            </div>

            <div className={`px-3 py-1 rounded border backdrop-blur-sm text-xs font-mono uppercase flex items-center transition-all ${omniConnect ? 'bg-saos-accent text-black border-saos-accent' : 'bg-saos-accent/10 border-saos-accent text-saos-accent'}`}>
                <Infinity size={12} className="mr-2" />
                SCOPE: {omniConnect ? 'PLANETARY (ALL DEVICES)' : 'LOCAL CLUSTER'}
            </div>

            {thirdPartyEntry && (
              <div className="px-3 py-1 rounded border backdrop-blur-sm text-xs font-mono uppercase flex items-center bg-yellow-500/10 border-yellow-500 text-yellow-500 animate-pulse">
                <Building2 size={12} className="mr-2" />
                THIRD PARTY ENTRY: ACTIVE
              </div>
            )}
         </div>
      </div>

      {/* Control Deck */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-32">
         {/* Deployment Control */}
         <button 
           onClick={() => handleStartDeployment(false)}
           disabled={isDeploying}
           className={`border p-4 flex flex-col items-center justify-center transition-all group
             ${isDeploying ? 'bg-saos-card border-saos-border cursor-default' : 'bg-saos-bg border-saos-accent hover:bg-saos-accent/10'}
           `}
         >
           {isDeploying ? (
             <DownloadCloud className="mb-2 text-saos-muted animate-bounce" size={24} />
           ) : (
             <Layers className="mb-2 text-saos-accent" size={24} />
           )}
           <span className={`font-bold uppercase tracking-wider text-xs md:text-sm ${isDeploying ? 'text-saos-muted' : 'text-white'}`}>
             {isDeploying ? 'Recursive...' : 'Engage Autonomous'}
           </span>
         </button>

         {/* Omni Connect Control (New) */}
         <button 
           onClick={handleOmniConnect}
           disabled={!isDeploying || omniConnect}
           className={`border p-4 flex flex-col items-center justify-center transition-all
             ${!isDeploying ? 'bg-saos-card border-saos-border opacity-50 cursor-not-allowed' : 
               omniConnect ? 'bg-saos-accent text-black border-saos-accent' : 'bg-saos-bg border-saos-accent hover:bg-saos-accent/10'}
           `}
         >
           <LinkIcon className={`mb-2 ${omniConnect ? 'animate-pulse' : 'text-saos-accent'}`} size={24} />
           <span className="font-bold uppercase tracking-wider text-xs md:text-sm">
             {omniConnect ? 'Global Bridge' : 'Connect All'}
           </span>
         </button>

         {/* Protocol Status */}
         <div className="bg-saos-card border border-saos-border p-4 flex flex-col justify-center space-y-2">
            <div className="flex justify-between text-[10px] text-saos-muted uppercase">
              <span>Interfaces</span>
              <span className="text-saos-accent">BRIDGED</span>
            </div>
            <div className="grid grid-cols-4 gap-1 text-center text-[9px] font-mono text-white">
              <div className="bg-black border border-saos-border py-1 rounded">SAT</div>
              <div className="bg-black border border-saos-border py-1 rounded">FIB</div>
              <div className="bg-black border border-saos-border py-1 rounded">5G</div>
              <div className="bg-black border border-saos-border py-1 rounded">LORA</div>
            </div>
            <div className="flex items-center text-[9px] text-saos-muted mt-1">
               <Cpu size={10} className="mr-1" />
               RECURSION: UNLIMITED
            </div>
         </div>

         {/* Broadcast Trigger */}
         <button 
           onClick={handleBroadcast}
           disabled={!isDeploying}
           className={`border p-4 flex flex-col items-center justify-center transition-all
             ${!isDeploying ? 'bg-saos-card border-saos-border opacity-50 cursor-not-allowed' : 'bg-saos-text text-black hover:bg-white'}
           `}
         >
           <Activity className="mb-2" size={24} />
           <span className="font-bold uppercase tracking-wider text-xs md:text-sm">
             Broadcast
           </span>
         </button>
      </div>
    </div>
  );
};