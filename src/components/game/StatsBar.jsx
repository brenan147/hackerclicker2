import React from 'react';
import { formatBTC } from '@/lib/gameData';
import { Zap, Cpu, MousePointer, Shield } from 'lucide-react';

export default function StatsBar({ clickPower, bps, totalClicks, totalBtc, firewallLevel }) {
  const stats = [
    { icon: MousePointer, label: 'Click Power', value: `+${formatBTC(clickPower)}` },
    { icon: Cpu, label: 'BTC/sec', value: formatBTC(bps) },
    { icon: Zap, label: 'Total Clicks', value: formatBTC(totalClicks) },
    { icon: Shield, label: 'Firewall', value: `Lv.${firewallLevel}` },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {stats.map(s => (
        <div key={s.label} className="bg-card/50 border border-border/30 rounded-lg p-2 text-center">
          <s.icon className="w-3 h-3 mx-auto mb-1 text-muted-foreground" />
          <p className="font-display text-xs font-bold text-foreground">{s.value}</p>
          <p className="text-[10px] text-muted-foreground">{s.label}</p>
        </div>
      ))}
    </div>
  );
}