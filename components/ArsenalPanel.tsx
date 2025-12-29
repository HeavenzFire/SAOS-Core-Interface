import React from 'react';
import { Shield, Lock, Network, Share2, ZapOff, Brain, Check, Crosshair, Wifi, Satellite, BookOpen, Coins, Users, Globe, Leaf, Cpu } from 'lucide-react';
import { ARSENAL_MODULES, ArsenalModule } from '../types';

interface ArsenalPanelProps {
  stagedModules: string[];
  toggleModule: (id: string) => void;
  logAction: (msg: string, type: 'info' | 'success' | 'warning') => void;
}

const IconMap: Record<string, React.FC<any>> = {
  Shield, Lock, Network, Share2, ZapOff, Brain, Wifi, Satellite, BookOpen, Coins, Users, Globe, Leaf, Cpu
};

export const ArsenalPanel: React.FC<ArsenalPanelProps> = ({ stagedModules, toggleModule, logAction }) => {

  const handleToggle = (module: ArsenalModule) => {
    const isAdding = !stagedModules.includes(module.id);
    toggleModule(module.id);
    if (isAdding) {
      logAction(`Module ARMED: ${module.name}`, 'info');
    } else {
      logAction(`Module DISARMED: ${module.name}`, 'warning');
    }
  };

  const categories = [
    { key: 'privacy', label: 'Protect: Privacy & Safety', desc: 'Sovereignty shields & Child protection' },
    { key: 'infrastructure', label: 'Connect: Global Mesh', desc: 'Unbreakable infrastructure & uplinks' },
    { key: 'empowerment', label: 'Empower: Knowledge & Value', desc: 'Education & Resource distribution' },
    { key: 'decentralized', label: 'Decentralize: Federation', desc: 'Alternative social networks' },
    { key: 'detox', label: 'Enhance: Clarity', desc: 'Addiction reclamation & Focus' }
  ];

  return (
    <div className="space-y-8 animate-fadeIn h-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Crosshair className="mr-3 text-saos-accent" />
            System Arsenal
          </h2>
          <p className="text-saos-muted text-sm mt-1">Add All. Connect All. Protect All. Enhance All. Empower All.</p>
        </div>
        <div className="text-xs font-mono text-saos-accent border border-saos-accent px-3 py-1 rounded">
          {stagedModules.length} MODULES STAGED
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 pb-8">
        {categories.map(cat => (
          <div key={cat.key} className="space-y-4">
            <div className="border-b border-saos-border pb-2 mb-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">{cat.label}</h3>
              <p className="text-xs text-saos-muted">{cat.desc}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ARSENAL_MODULES.filter(m => m.category === cat.key).map(module => {
                const Icon = IconMap[module.icon] || Shield;
                const isSelected = stagedModules.includes(module.id);
                
                return (
                  <div 
                    key={module.id}
                    onClick={() => handleToggle(module)}
                    className={`
                      relative p-4 border rounded cursor-pointer transition-all duration-300 group h-full
                      ${isSelected 
                        ? 'bg-saos-accent bg-opacity-10 border-saos-accent' 
                        : 'bg-saos-card border-saos-border hover:border-saos-muted'}
                    `}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className={`p-2 rounded ${isSelected ? 'bg-saos-accent text-black' : 'bg-black text-saos-muted group-hover:text-white'}`}>
                        <Icon size={20} />
                      </div>
                      {isSelected && <Check size={16} className="text-saos-accent" />}
                    </div>
                    
                    <h4 className={`font-bold font-mono text-sm mb-1 ${isSelected ? 'text-white' : 'text-saos-text'}`}>
                      {module.name}
                    </h4>
                    <p className="text-xs text-saos-muted leading-relaxed">
                      {module.description}
                    </p>
                    
                    {isSelected && (
                      <div className="absolute inset-0 border-2 border-saos-accent opacity-20 pointer-events-none rounded" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};