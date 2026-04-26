// @ts-nocheck
import React from 'react';
import { ETH_UPGRADES, formatETH } from '@/lib/gameData';
import { sounds } from '@/lib/sounds';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Wifi, Building2, Shield, Lock } from 'lucide-react';

const GAME_TABS = [
  { key: 'wifi', label: 'WiFi', icon: Wifi },
  { key: 'bank', label: 'Bank', icon: Building2 },
  { key: 'firewall', label: 'Defense', icon: Shield },
];

function EthUpgradeItem({ upgrade, owned, eth, onBuy }) {
  const purchased = owned > 0;
  const canAfford = eth >= upgrade.baseCost;

  return (
    <button
      onClick={() => { if (!purchased && canAfford) { sounds.buy(); onBuy(upgrade.id); } }}
      disabled={purchased || !canAfford}
      className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left
        ${purchased
          ? 'border-purple-500/40 bg-purple-500/10 opacity-70 cursor-default'
          : canAfford
            ? 'border-purple-500/40 bg-purple-500/5 hover:bg-purple-500/10 hover:border-purple-500/60 cursor-pointer'
            : 'border-border/30 bg-card/30 opacity-40 cursor-not-allowed'}`}
    >
      <span className="text-2xl">{upgrade.icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-display text-xs font-bold text-purple-300 truncate">{upgrade.name}</span>
          {purchased && <span className="text-[10px] text-purple-400 bg-purple-500/20 px-1.5 rounded">OWNED</span>}
        </div>
        <p className="text-xs text-muted-foreground truncate">{upgrade.desc}</p>
      </div>
      {!purchased && (
        <div className="shrink-0 text-right">
          <span className={`font-display text-xs font-bold ${canAfford ? 'text-purple-300' : 'text-destructive'}`}>
            Ξ{upgrade.baseCost}
          </span>
        </div>
      )}
    </button>
  );
}

export default function EthShop({ eth, ethUpgrades, onBuy, firewallLevel }) {
  const unlocked = firewallLevel >= 2;

  if (!unlocked) {
    return (
      <div className="border border-purple-500/20 rounded-xl bg-card/50 backdrop-blur p-6 text-center space-y-2">
        <Lock className="w-8 h-8 text-purple-400/40 mx-auto" />
        <p className="font-display text-sm text-purple-400/60">Ethereum Upgrades</p>
        <p className="text-xs text-muted-foreground">Unlock at Firewall Level 2</p>
        <p className="text-xs text-muted-foreground/60">Current: Lv.{firewallLevel}</p>
      </div>
    );
  }

  return (
    <div className="border border-purple-500/30 rounded-xl bg-card/50 backdrop-blur overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.08)]">
      <div className="px-3 py-2 border-b border-purple-500/20 bg-purple-500/5 flex items-center justify-between">
        <h3 className="font-display text-xs font-bold text-purple-300 tracking-wider">// ETH UPGRADES</h3>
        <span className="font-display text-sm font-bold text-purple-300">Ξ{formatETH(eth)}</span>
      </div>
      <Tabs defaultValue="wifi" className="w-full">
        <TabsList className="w-full rounded-none bg-secondary/30 border-b border-border/20">
          {GAME_TABS.map(t => (
            <TabsTrigger key={t.key} value={t.key} className="flex-1 gap-1 text-xs font-display">
              <t.icon className="w-3 h-3" /> {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {GAME_TABS.map(t => (
          <TabsContent key={t.key} value={t.key} className="m-0">
            <ScrollArea className="h-[220px]">
              <div className="p-2 space-y-1.5">
                {ETH_UPGRADES.filter(u => u.game === t.key).map(u => (
                  <EthUpgradeItem
                    key={u.id}
                    upgrade={u}
                    owned={ethUpgrades[u.id] || 0}
                    eth={eth}
                    onBuy={onBuy}
                  />
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}