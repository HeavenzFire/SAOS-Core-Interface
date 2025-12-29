import React, { useState, useEffect } from 'react';
import { Sprout, Package, Lock, Send, FileCode, Check, Flame, Crosshair, EyeOff } from 'lucide-react';
import { Spore, SAMPLE_FILES, ARSENAL_MODULES } from '../types';

interface SporePanelProps {
  spores: Spore[];
  addSpore: (s: Spore) => void;
  updateSporeStatus: (id: string, status: Spore['status'], progress: number) => void;
  logAction: (msg: string, type: 'info' | 'success' | 'warning') => void;
  stagedModuleIds: string[];
}

export const SporePanel: React.FC<SporePanelProps> = ({ spores, addSpore, updateSporeStatus, logAction, stagedModuleIds }) => {
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<string[]>(['saos_core.py']);
  const [pubKey, setPubKey] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  // Autonomous Spore Generation Daemon
  useEffect(() => {
    const daemon = setInterval(() => {
        // Limit active spores to prevent memory overload in UI
        if (spores.filter(s => s.status !== 'deployed').length < 3) {
            const variant = Math.floor(Math.random() * 9999);
            const autoId = Math.random().toString(36).substr(2, 9);
            const autoSpore: Spore = {
                id: autoId,
                name: `Auto-Unit-${variant}`,
                purpose: 'Autonomous Network Expansion & Integrity Verification',
                files: ['saos_core.py', 'phase3_deployment.py'],
                modules: ARSENAL_MODULES.slice(0, 2), // Auto-include basic modules
                status: 'idle',
                progress: 0
            };
            
            addSpore(autoSpore);
            simulateDeployment(autoId, autoSpore.name, 2);
        }
    }, 4500); // Deploy new unit every 4.5 seconds

    return () => clearInterval(daemon);
  }, [spores, addSpore]);

  const toggleFile = (file: string) => {
    if (file === 'saos_core.py') return; // Mandatory
    setSelectedFiles(prev => 
      prev.includes(file) ? prev.filter(f => f !== file) : [...prev, file]
    );
  };

  const handleCreate = () => {
    if (!name || !purpose) return;
    
    // Resolve staged modules
    const modules = ARSENAL_MODULES.filter(m => stagedModuleIds.includes(m.id));

    const newSpore: Spore = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      purpose,
      files: selectedFiles,
      modules: modules,
      recipientKey: pubKey,
      status: 'idle',
      progress: 0
    };

    addSpore(newSpore);
    resetForm();
    simulateDeployment(newSpore.id, newSpore.name, modules.length);
  };

  const resetForm = () => {
    setName('');
    setPurpose('');
    setPubKey('');
    setSelectedFiles(['saos_core.py']);
  };

  const simulateDeployment = async (id: string, sporeName: string, moduleCount: number) => {
    // Applied Protocol.run_invisibly
    if (!sporeName.startsWith('Auto-Unit')) {
        logAction(`[Invisible Mode] Spore deployment initiated silently...`, 'system');
    }
    
    // Create destination (Silent)
    await new Promise(r => setTimeout(r, 400));
    // Silent execution...

    // Archiving (Silent)
    updateSporeStatus(id, 'archiving', 10);
    await new Promise(r => setTimeout(r, 800));
    updateSporeStatus(id, 'archiving', 100);
    // Silent execution...

    // Encryption (Silent)
    if (pubKey) {
        updateSporeStatus(id, 'encrypting', 0);
        await new Promise(r => setTimeout(r, 600));
        updateSporeStatus(id, 'encrypting', 50);
        await new Promise(r => setTimeout(r, 600));
        updateSporeStatus(id, 'encrypting', 100);
    }

    // Deploy (Silent)
    updateSporeStatus(id, 'ready', 50);
    await new Promise(r => setTimeout(r, 400));
    
    updateSporeStatus(id, 'deployed', 100);
    
    // Single completion log for the background process
    if (Math.random() > 0.5 || !sporeName.startsWith('Auto-Unit')) {
        logAction(`[Invisible Mode] Spore ${sporeName} propagated silently to edge.`, 'success');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      
      {/* Creation Form */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Flame className="mr-3 text-saos-accent" />
            Spore Propagation
          </h2>
          <div className="flex items-center space-x-2 mt-1">
             <p className="text-saos-muted text-sm">Configure GuardianOS Edge Units</p>
             <span className="flex items-center text-[10px] uppercase bg-saos-card border border-saos-muted/30 px-2 py-0.5 rounded text-saos-muted">
               <EyeOff size={10} className="mr-1"/> Protocol: Invisible
             </span>
             <span className="flex items-center text-[10px] uppercase bg-saos-card border border-saos-accent/30 px-2 py-0.5 rounded text-saos-accent animate-pulse">
               AUTONOMOUS DAEMON ACTIVE
             </span>
          </div>
        </div>

        <div className="bg-saos-card border border-saos-border p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-xs uppercase text-saos-muted">Unit Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Reclamation Unit Alpha"
              className="w-full bg-black border border-saos-border p-2 text-white font-mono focus:border-saos-accent focus:outline-none"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs uppercase text-saos-muted">Mission Purpose</label>
            <textarea 
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="e.g. Establish local Mastodon node, block tracker extraction..."
              className="w-full bg-black border border-saos-border p-2 text-white font-mono h-24 focus:border-saos-accent focus:outline-none"
            />
          </div>

          <div className="p-3 bg-black border border-saos-border rounded">
            <div className="flex items-center justify-between mb-2">
               <label className="text-xs uppercase text-saos-muted flex items-center">
                 <Crosshair size={12} className="mr-1"/> Armed Modules
               </label>
               <span className="text-xs text-saos-accent font-mono">{stagedModuleIds.length} READY</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {stagedModuleIds.length === 0 ? (
                <span className="text-xs text-saos-muted italic">No modules armed in Arsenal...</span>
              ) : (
                ARSENAL_MODULES.filter(m => stagedModuleIds.includes(m.id)).map(m => (
                  <span key={m.id} className="text-xs bg-saos-accent bg-opacity-10 text-saos-accent border border-saos-accent px-2 py-1 rounded">
                    {m.name}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase text-saos-muted">Payload (Silicon & Sinew)</label>
            <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
              {SAMPLE_FILES.map(file => (
                <div 
                  key={file}
                  onClick={() => toggleFile(file)}
                  className={`flex items-center p-2 cursor-pointer border transition-all ${selectedFiles.includes(file) ? 'border-saos-accent bg-saos-accent bg-opacity-5' : 'border-saos-border hover:border-saos-muted'}`}
                >
                  <div className={`w-4 h-4 border mr-3 flex items-center justify-center ${selectedFiles.includes(file) ? 'border-saos-accent bg-saos-accent' : 'border-saos-muted'}`}>
                    {selectedFiles.includes(file) && <Check size={10} className="text-black" />}
                  </div>
                  <FileCode size={14} className="mr-2 text-saos-muted" />
                  <span className="text-sm font-mono">{file}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase text-saos-muted flex items-center">
              <Lock size={12} className="mr-1" />
              Recipient Public Key (Optional)
            </label>
            <input 
              type="text" 
              value={pubKey}
              onChange={(e) => setPubKey(e.target.value)}
              placeholder="age1..."
              className="w-full bg-black border border-saos-border p-2 text-white font-mono text-sm focus:border-saos-accent focus:outline-none"
            />
          </div>

          <button 
            onClick={handleCreate}
            disabled={!name || !purpose || isCreating}
            className="w-full py-3 bg-saos-text text-black font-bold uppercase tracking-wider hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex items-center justify-center"
          >
            <Package className="mr-2" size={18} />
            Ignite Spore (Silent)
          </button>
        </div>
      </div>

      {/* Spore List */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Send className="mr-3 text-saos-muted" />
            Live Deployments
          </h2>
          <p className="text-saos-muted text-sm mt-1">Real-time Growth Tracking</p>
        </div>

        <div className="space-y-4">
          {spores.length === 0 && (
            <div className="text-saos-muted italic text-center py-12 border border-dashed border-saos-border">
              Initializing Autonomous Daemon...
            </div>
          )}
          
          {spores.slice().reverse().map(spore => (
            <div key={spore.id} className="bg-saos-card border-l-2 border-saos-accent p-4 relative overflow-hidden group">
               <div className="flex justify-between items-start mb-2">
                 <h3 className="font-bold text-white">{spore.name}</h3>
                 <span className={`text-xs uppercase px-2 py-0.5 rounded ${spore.status === 'deployed' ? 'bg-saos-accent text-black' : 'bg-saos-border text-saos-muted'}`}>
                   {spore.status}
                 </span>
               </div>
               <p className="text-xs text-saos-muted mb-4">{spore.purpose}</p>
               
               <div className="flex flex-wrap gap-2 mb-3">
                 {spore.modules && spore.modules.map(m => (
                   <span key={m.id} className="text-[10px] font-mono border border-saos-muted text-saos-muted px-1.5 py-0.5 rounded">
                     {m.name}
                   </span>
                 ))}
               </div>
               
               <div className="flex items-center space-x-4 text-xs font-mono text-saos-muted">
                 <span className="flex items-center"><FileCode size={12} className="mr-1"/> {spore.files.length} Files</span>
                 {spore.recipientKey && <span className="flex items-center"><Lock size={12} className="mr-1"/> Secured</span>}
                 <span className="flex items-center text-saos-muted/50"><EyeOff size={10} className="mr-1"/> Silent</span>
               </div>

               {spore.status !== 'deployed' && spore.status !== 'idle' && (
                 <div className="absolute bottom-0 left-0 h-1 bg-saos-accent transition-all duration-300" style={{ width: `${spore.progress}%` }} />
               )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};