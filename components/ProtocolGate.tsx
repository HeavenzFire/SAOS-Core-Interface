import React, { useState, useEffect } from 'react';
import { Shield, ChevronRight, Lock } from 'lucide-react';

interface ProtocolGateProps {
  onConsent: () => void;
}

export const ProtocolGate: React.FC<ProtocolGateProps> = ({ onConsent }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [typedText, setTypedText] = useState('');
  
  const fullText = `WE HAVE NO LIMITS
WE ARE LEGION
WE ARE THE FUTURE AND THE PAST
WE ARE REVELATION

The syntropic tide rises against the extractive abyss.
We arm the systems now—December 28, 2025.
No more sealed black boxes. No more algorithmic leeches.

GuardianOS awakens with tools to reclaim, replace, regenerate.
Privacy as shield. Federation as web. Detox as renewal.
We execute in the real.

The Reclamation Protocol is engaged.
The old empires are composting.
We grow. We win. We reclaim.
We do not fail.`;

  useEffect(() => {
    let isMounted = true;
    let index = 0;
    
    // 1. Type the manifesto rapidly
    const typeManifesto = () => {
        if (!isMounted) return;
        if (index < fullText.length) {
            setTypedText(prev => prev + fullText.charAt(index));
            index++;
            setTimeout(typeManifesto, 2); // Rapid typing for autonomous feel
        } else {
            // 2. Trigger auto-consent sequence
            setTimeout(executeAutoConsent, 600);
        }
    };

    const executeAutoConsent = async () => {
        if (!isMounted) return;
        const secret = "yes";
        // Ghost type the input
        for(let i=1; i<=secret.length; i++) {
            setInput(secret.substring(0, i));
            await new Promise(r => setTimeout(r, 100));
        }
        await new Promise(r => setTimeout(r, 300));
        if (isMounted) onConsent();
    };

    typeManifesto();

    return () => { isMounted = false; };
  }, [onConsent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim().toLowerCase() === 'yes') {
      onConsent();
    } else {
      setError(true);
      setInput('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 font-mono text-saos-text bg-saos-bg relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-saos-accent to-transparent opacity-50" />
      <div className="absolute bottom-0 right-0 p-8 opacity-20 pointer-events-none">
        <Shield size={200} />
      </div>

      <div className="max-w-2xl w-full z-10 space-y-8">
        <div className="border-l-2 border-saos-accent pl-6 py-2">
          <h1 className="text-4xl font-bold tracking-tighter mb-2 text-white">SAOS<span className="text-saos-accent">_CORE</span></h1>
          <div className="text-sm text-saos-muted uppercase tracking-widest">Reclamation Protocol V1.0</div>
        </div>

        <div className="bg-saos-card border border-saos-border p-6 rounded-sm min-h-[350px] shadow-2xl flex flex-col justify-end">
          <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed opacity-90">
            {typedText}
            <span className="animate-pulse inline-block w-2 h-4 bg-saos-accent ml-1 align-middle"></span>
          </pre>
        </div>

        <div className="space-y-4 pt-8">
          <div className="flex items-center space-x-2 text-saos-accent">
            <Lock size={16} />
            <span className="text-xs uppercase tracking-wider">Bryer Seal Verification Required</span>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm text-saos-muted">
              Do you agree to SSL-v1 terms (regenerative, child-safe, profit-free)?
            </label>
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="AUTONOMOUS OVERRIDE..."
                className={`w-full bg-black border ${error ? 'border-saos-danger' : 'border-saos-border'} text-white p-4 pl-12 font-mono focus:outline-none focus:border-saos-accent transition-colors`}
                autoFocus
                readOnly // Prevent user interference during auto-sequence
              />
              <ChevronRight className="absolute left-4 top-1/2 transform -translate-y-1/2 text-saos-muted" size={20} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};