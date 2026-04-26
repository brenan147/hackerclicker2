import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ACHIEVEMENTS } from '@/lib/gameData';
import { X, Trophy, Lock } from 'lucide-react';

export default function Achievements({ achievements = {}, onClose }) {
  const unlockedCount = Object.keys(achievements || {}).length;
  const totalCount = ACHIEVEMENTS.length;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Achievements
            <Badge className="bg-yellow-600">{unlockedCount}/{totalCount}</Badge>
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 max-h-96 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map(achievement => {
              const isUnlocked = achievements && achievements[achievement.id];
              const rewardText = Object.entries(achievement.reward)
                .map(([key, value]) => {
                  if (key === 'btc') return `₿${value}`;
                  if (key === 'eth') return `${value} ETH`;
                  if (key === 'bps') return `+${value} BPS`;
                  if (key === 'clickPower') return `+${value} Click Power`;
                  return `${key}: ${value}`;
                })
                .join(', ');

              return (
                <Card
                  key={achievement.id}
                  className={`bg-slate-800 border-slate-600 ${
                    isUnlocked ? 'border-yellow-500/50 bg-slate-800/80' : 'opacity-60'
                  }`}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{achievement.icon}</span>
                      {isUnlocked ? (
                        <Badge className="bg-green-600 text-white">Unlocked</Badge>
                      ) : (
                        <Lock className="w-4 h-4 text-slate-500" />
                      )}
                    </div>
                    <CardTitle className={`text-sm ${isUnlocked ? 'text-white' : 'text-slate-400'}`}>
                      {achievement.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className={`text-xs mb-2 ${isUnlocked ? 'text-slate-300' : 'text-slate-500'}`}>
                      {achievement.desc}
                    </p>
                    {isUnlocked && (
                      <p className="text-green-400 text-xs font-semibold">
                        Reward: {rewardText}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {unlockedCount === 0 && (
            <div className="text-center py-8 text-slate-400">
              <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No achievements unlocked yet.</p>
              <p className="text-sm">Keep playing to unlock rewards!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}