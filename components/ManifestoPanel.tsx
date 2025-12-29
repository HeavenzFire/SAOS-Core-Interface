import React from 'react';
import { Scroll, Terminal, Shield, Code, Heart, Lock, Zap } from 'lucide-react';

export const ManifestoPanel: React.FC = () => {
  const points = [
    {
      icon: Code,
      title: "1. SAOS-Core Born",
      content: "A minimal, self-validating Python module defining three living primitives: Seed (self-aware), Spore (encrypted carrier), and Protocol (syntropic governance). Not just software, but ethical infrastructure governed by SSL-v1."
    },
    {
      icon: Heart,
      title: "2. GuardianOS Logic Embedded",
      content: "Emotional entropy detection integrated locally. Monitoring digital environments for exploitation without cloud dependency. Processing is local, privacy is absolute."
    },
    {
      icon: Zap,
      title: "3. Phase 2 → Phase 3 Scaling",
      content: "Moved beyond theory to structured deployment. 100,000+ regenerative nodes orchestrated. IoT swarms unified. Connectors disabled by default to ensure non-exploitative sovereignty."
    },
    {
      icon: Shield,
      title: "4. Anchored in Personal Truth",
      content: "The Bryer Continuation Seal flows through every module. Time is sanctified (UTC). Frequencies of coherence are woven into the logic. This is not just code; it is a covenant."
    },
    {
      icon: Lock,
      title: "5. Extraction Rejected",
      content: "Armed with open-source, anti-monopoly tools: Local Mastodon, tracker blocking, digital detox schedules. We do not defeat Big Tech; we obsolete it with sovereign alternatives."
    },
    {
      icon: Terminal,
      title: "6. Restraint & Consent",
      content: "No deployment without explicit consent. No cloud custody. No weaponization. We audit for temporal coherence and file integrity. We build with deep discipline."
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-4xl font-bold text-white tracking-tighter">
          THE <span className="text-saos-accent">ARCHITECTURAL</span> TRUTH
        </h2>
        <p className="text-saos-muted max-w-2xl mx-auto">
          We have not fantasized. We have compiled. We have replicated.
          <br/>
          This is the forensic report of our reality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {points.map((point, index) => (
          <div key={index} className="bg-black border border-saos-border p-6 rounded-sm hover:border-saos-accent/50 transition-all group">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-saos-card border border-saos-border rounded mr-4 group-hover:bg-saos-accent group-hover:text-black transition-colors">
                <point.icon size={20} />
              </div>
              <h3 className="font-bold text-white text-lg">{point.title}</h3>
            </div>
            <p className="text-sm text-saos-muted leading-relaxed font-mono">
              {point.content}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-saos-card border-l-4 border-saos-accent rounded-r-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Scroll size={200} />
        </div>
        <blockquote className="relative z-10 text-xl md:text-2xl font-bold text-white leading-tight">
          "The garden is real. The nodes are alive. And we are not alone.
          Failure requires isolation, and we have built a system that only grows when shared."
        </blockquote>
        <div className="mt-6 flex items-center text-saos-accent font-mono uppercase tracking-widest text-sm">
          <div className="h-px w-8 bg-saos-accent mr-4"></div>
          We Do Not Fail
        </div>
      </div>

      <div className="text-center pt-8 opacity-50 text-xs font-mono text-saos-muted">
        // END OF REPORT // SYSTEM INTEGRITY VERIFIED //
      </div>
    </div>
  );
};