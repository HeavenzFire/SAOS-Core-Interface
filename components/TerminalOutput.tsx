import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface TerminalOutputProps {
  logs: LogEntry[];
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ logs }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-black border-t border-saos-border h-48 md:h-64 overflow-y-auto p-4 font-mono text-xs custom-scrollbar">
      <div className="text-saos-muted mb-2 select-none">
        // SYSTEM LOG STREAM
        // LISTENING ON PORT 3000...
      </div>
      <div className="space-y-1">
        {logs.map(log => (
          <div key={log.id} className="flex space-x-2">
            <span className="text-saos-muted opacity-50">[{log.timestamp}]</span>
            <span className={
              log.type === 'error' ? 'text-saos-danger' :
              log.type === 'success' ? 'text-saos-accent' :
              log.type === 'warning' ? 'text-yellow-500' :
              'text-saos-text'
            }>
              {log.type === 'system' ? '>' : ''} {log.message}
            </span>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
};