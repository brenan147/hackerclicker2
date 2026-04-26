// @ts-nocheck
import React from 'react';
import { CLICK_UPGRADES, PASSIVE_UPGRADES, getUpgradeCost, formatBTC } from '@/lib/gameData';
import { sounds } from '@/lib/sounds';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Zap, Cpu } from 'lucide-react';

function UpgradeItem({ upgrade, owned, btc, onBuy }) {
  const cost = getUpgradeCost(upgrade.baseCost, upgrade.costMult, owned);
  const canAfford = btc >= cost;

  return (
    <button
      onClick={() => { if (canAfford) sounds.buy(); onBuy(upgrade.id); }}
      disabled={!canAfford}
      className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left
        ${canAfford 
          ? 'border-primary/40 bg-primary/5 hover:bg-primary/10 hover:border-primary/60 cursor-pointer' 
          : 'border-border/30 bg-card/30 opacity-50 cursor-not-allowed'}`}
    >
      <span className="text-2xl">{upgrade.icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-xs font-bold truncate">{upgrade.name}</span>
          <span className="text-xs text-muted-foreground">x{owned}</span>
        </div>
        <p className="text-xs text-muted-foreground truncate">{upgrade.desc}</p>
      </div>
      <div className="text-right shrink-0">
        <span className={`font-display text-xs font-bold ${canAfford ? 'text-accent' : 'text-destructive'}`}>
          ₿{formatBTC(cost)}
        </span>
      </div>
    </button>
  );
}

export default function UpgradeShop({ btc, upgrades, onBuy }) {
  return (
    <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur overflow-hidden">
      <Tabs defaultValue="click" className="w-full">
        <TabsList className="w-full rounded-none bg-secondary/50 border-b border-border/30">
          <TabsTrigger value="click" className="flex-1 gap-1 text-xs font-display">
            <Zap className="w-3 h-3" /> Click Power
          </TabsTrigger>
          <TabsTrigger value="passive" className="flex-1 gap-1 text-xs font-display">
            <Cpu className="w-3 h-3" /> Auto-Mine
          </TabsTrigger>
        </TabsList>
        <TabsContent value="click" className="m-0">
          <ScrollArea className="h-[300px] md:h-[400px]">
            <div className="p-2 space-y-1.5">
              {CLICK_UPGRADES.map(u => (
                <UpgradeItem key={u.id} upgrade={u} owned={upgrades[u.id] || 0} btc={btc} onBuy={onBuy} />
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        <TabsContent value="passive" className="m-0">
          <ScrollArea className="h-[300px] md:h-[400px]">
            <div className="p-2 space-y-1.5">
              {PASSIVE_UPGRADES.map(u => (
                <UpgradeItem key={u.id} upgrade={u} owned={upgrades[u.id] || 0} btc={btc} onBuy={onBuy} />
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}