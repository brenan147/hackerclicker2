import React from 'react';
import { Wifi, Building2, Shield, Key, Zap } from 'lucide-react';
import { sounds } from '@/lib/sounds';

export default function MinigamePanel({ onOpenWifi, onOpenBank, onOpenFirewall, onOpenEncryption, onOpenDDoS, cooldowns }) {
  const games = [
    { key: 'wifi', label: 'Hack WiFi', icon: Wifi, color: 'text-primary border-primary/30 hover:bg-primary/10', onClick: onOpenWifi },
    { key: 'bank', label: 'Bank Heist', icon: Building2, color: 'text-destructive border-destructive/30 hover:bg-destructive/10', onClick: onOpenBank },
    { key: 'firewall', label: 'Defend', icon: Shield, color: 'text-blue-400 border-blue-500/30 hover:bg-blue-500/10', onClick: onOpenFirewall },
    { key: 'encryption', label: 'Decrypt', icon: Key, color: 'text-purple-400 border-purple-500/30 hover:bg-purple-500/10', onClick: onOpenEncryption },
    { key: 'ddos', label: 'DDoS Attack', icon: Zap, color: 'text-red-400 border-red-500/30 hover:bg-red-500/10', onClick: onOpenDDoS },
  ];

  return (
    <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur p-3 space-y-2">
      <h3 className="font-display text-xs font-bold tracking-wider text-muted-foreground uppercase">// Minigames</h3>
      <div className="grid grid-cols-2 gap-2">
        {games.map(g => {
          const cd = cooldowns[g.key] || 0;
          const ready = cd <= 0;
          return (
            <button
              key={g.key}
              onClick={ready ? () => { sounds.minigameOpen(); g.onClick(); } : undefined}
              disabled={!ready}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all
                ${ready ? g.color + ' cursor-pointer' : 'border-border/20 text-muted-foreground/40 cursor-not-allowed'}`}
            >
              <g.icon className="w-5 h-5" />
              <span className="text-xs font-display">{ready ? g.label : `${cd}s`}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}