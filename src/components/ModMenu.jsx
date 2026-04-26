// @ts-nocheck
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export default function ModMenu({ game, onClose }) {
  const [btc, setBtc] = useState(game.btc);
  const [eth, setEth] = useState(game.eth);
  const [clickPower, setClickPower] = useState(game.clickPower);
  const [bps, setBps] = useState(game.bps);
  const [firewallLevel, setFirewallLevel] = useState(game.firewallLevel);

  const applyChanges = () => {
    game.setBtc(Number(btc));
    game.setEth(Number(eth));
    game.setClickPower(Number(clickPower));
    game.setBps(Number(bps));
    game.setFirewallLevel(Number(firewallLevel));
    onClose();
  };

  const unlockAll = () => {
    game.unlockAllUpgrades();
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        className="bg-card border border-border rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 20 }}
        animate={{ y: 0 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-display text-lg font-bold text-primary">Mod Menu</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 space-y-4">
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">BTC</label>
              <input
                type="number"
                value={btc}
                onChange={(e) => setBtc(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">ETH</label>
              <input
                type="number"
                value={eth}
                onChange={(e) => setEth(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Click Power</label>
              <input
                type="number"
                value={clickPower}
                onChange={(e) => setClickPower(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">BPS</label>
              <input
                type="number"
                value={bps}
                onChange={(e) => setBps(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Firewall Level</label>
              <input
                type="number"
                value={firewallLevel}
                onChange={(e) => setFirewallLevel(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={applyChanges} className="flex-1">
              Apply Changes
            </Button>
            <Button onClick={unlockAll} variant="secondary" className="flex-1">
              Unlock All Upgrades
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}