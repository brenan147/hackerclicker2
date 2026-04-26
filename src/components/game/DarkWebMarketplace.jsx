import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DARK_WEB_ITEMS } from '@/lib/gameData';
import { formatBTC } from '@/lib/gameData';
import { X, ShoppingCart } from 'lucide-react';

const RARITY_COLORS = {
  common: 'bg-gray-500',
  rare: 'bg-blue-500',
  epic: 'bg-purple-500',
  legendary: 'bg-yellow-500'
};

export default function DarkWebMarketplace({ btc = 0, onBuyItem, onClose }) {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleBuy = (item) => {
    onBuyItem(item.id);
    setSelectedItem(null);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">🕸️</span>
            Dark Web Marketplace
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4">
          <div className="mb-4 text-center">
            <p className="text-slate-300 mb-2">Your BTC Balance: <span className="text-yellow-400 font-bold">₿{formatBTC(btc)}</span></p>
            <p className="text-slate-400 text-sm">⚠️ Items are one-time purchases. Choose wisely.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
            {DARK_WEB_ITEMS.map(item => {
              const canAfford = btc >= item.price;
              const owned = false; // Could track ownership if needed

              return (
                <Card
                  key={item.id}
                  className={`bg-slate-800 border-slate-600 cursor-pointer transition-all hover:border-slate-500 ${
                    !canAfford ? 'opacity-50' : ''
                  }`}
                  onClick={() => canAfford && setSelectedItem(item)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{item.icon}</span>
                      <Badge className={`${RARITY_COLORS[item.rarity]} text-white text-xs`}>
                        {item.rarity}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-sm">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-xs mb-2">{item.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-400 font-bold text-sm">₿{formatBTC(item.price)}</span>
                      {canAfford ? (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs">
                          <ShoppingCart className="w-3 h-3 mr-1" />
                          Buy
                        </Button>
                      ) : (
                        <span className="text-red-400 text-xs">Can't afford</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {selectedItem && (
            <div className="mt-6 p-4 bg-slate-800 rounded-lg border border-slate-600">
              <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                <span className="text-2xl">{selectedItem.icon}</span>
                {selectedItem.name}
                <Badge className={`${RARITY_COLORS[selectedItem.rarity]} text-white text-xs`}>
                  {selectedItem.rarity}
                </Badge>
              </h3>
              <p className="text-slate-300 mb-4">{selectedItem.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-yellow-400 font-bold">Price: ₿{formatBTC(selectedItem.price)}</span>
                <div className="space-x-2">
                  <Button variant="outline" onClick={() => setSelectedItem(null)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={() => handleBuy(selectedItem)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Confirm Purchase
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}