import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Zap, Target, X } from 'lucide-react';
import { sounds } from '@/lib/sounds';

const TARGET_SPAWN_RATE = 800; // ms
const GAME_DURATION = 20; // seconds
const TARGET_LIFETIME = 2000; // ms

export default function DDoSAttack({ clickPower = 1, ethUpgrades = {}, onReward, onClose }) {
  const [targets, setTargets] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [gameActive, setGameActive] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Calculate bonuses from ETH upgrades
  const timeBonus = ethUpgrades.e13 ? 5 : 0; // Botnet Amplifier
  const spawnRateBonus = ethUpgrades.e14 ? 0.3 : 0; // Traffic Surge
  const rewardMultiplier = ethUpgrades.e15 ? 3 : 1; // Zero-Day Exploit
  const autoClick = ethUpgrades.e16 || false; // Quantum Flood

  const actualDuration = GAME_DURATION + timeBonus;
  const actualSpawnRate = TARGET_SPAWN_RATE * (1 - spawnRateBonus);

  // Auto-click targets if upgrade is active
  useEffect(() => {
    if (!autoClick || !gameActive) return;

    const interval = setInterval(() => {
      setTargets(prev => {
        const newTargets = [...prev];
        // Auto-click all targets
        newTargets.forEach(target => {
          if (!target.clicked) {
            target.clicked = true;
            setScore(s => s + 10);
            sounds.click();
          }
        });
        return newTargets;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [autoClick, gameActive]);

  // Spawn targets
  useEffect(() => {
    if (!gameActive) return;

    const interval = setInterval(() => {
      setTargets(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * 80 + 10, // 10-90%
          y: Math.random() * 60 + 20, // 20-80%
          clicked: false,
          spawnTime: Date.now()
        }
      ]);
    }, actualSpawnRate);

    return () => clearInterval(interval);
  }, [gameActive, actualSpawnRate]);

  // Clean up expired targets and game timer
  useEffect(() => {
    if (!gameActive) return;

    const interval = setInterval(() => {
      const now = Date.now();
      setTargets(prev => prev.filter(target =>
        !target.clicked && (now - target.spawnTime) < TARGET_LIFETIME
      ));

      setTimeLeft(prev => {
        const newTime = prev - 0.1;
        if (newTime <= 0) {
          setGameActive(false);
          return 0;
        }
        return newTime;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [gameActive]);

  const clickTarget = useCallback((targetId) => {
    setTargets(prev => prev.map(target =>
      target.id === targetId ? { ...target, clicked: true } : target
    ));
    setScore(prev => prev + 10);
    sounds.click();
  }, []);

  const startGame = () => {
    setGameStarted(true);
    setGameActive(true);
    setScore(0);
    setTimeLeft(actualDuration);
    setTargets([]);
    sounds.minigameStart();
  };

  const endGame = () => {
    if (gameActive) {
      const reward = Math.floor(score * rewardMultiplier * (clickPower / 10 + 1));
      onReward(reward);
      sounds.success();
    }
    onClose();
  };

  const progressPercent = (timeLeft / actualDuration) * 100;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap className="w-6 h-6 text-red-400" />
            DDoS Attack
          </h2>
          <Button variant="ghost" size="sm" onClick={endGame}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4">
          {!gameStarted ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🌐</div>
              <h3 className="text-lg font-bold text-white mb-2">Launch DDoS Attack</h3>
              <p className="text-slate-300 mb-6">
                Click the targets to overwhelm the server! Fast clicking = more damage.
                {timeBonus > 0 && <span className="text-green-400"> +{timeBonus}s time bonus!</span>}
                {spawnRateBonus > 0 && <span className="text-blue-400"> {Math.floor(spawnRateBonus * 100)}% faster spawns!</span>}
              </p>
              <Button onClick={startGame} className="bg-red-600 hover:bg-red-700">
                Launch Attack
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-white">
                <div>Score: <span className="text-yellow-400 font-bold">{score}</span></div>
                <div>Time: <span className="text-red-400 font-bold">{timeLeft.toFixed(1)}s</span></div>
                <div>Multiplier: <span className="text-green-400 font-bold">{rewardMultiplier}x</span></div>
              </div>

              <Progress value={progressPercent} className="h-2" />

              <div className="relative bg-slate-800 rounded-lg h-64 overflow-hidden border border-slate-600">
                {targets.map(target => (
                  <button
                    key={target.id}
                    onClick={() => clickTarget(target.id)}
                    disabled={target.clicked}
                    className={`absolute w-8 h-8 rounded-full transition-all duration-200 ${
                      target.clicked
                        ? 'bg-green-500 scale-110'
                        : 'bg-red-500 hover:bg-red-400 animate-pulse'
                    }`}
                    style={{
                      left: `${target.x}%`,
                      top: `${target.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <Target className="w-4 h-4 text-white" />
                  </button>
                ))}

                {targets.length === 0 && gameActive && (
                  <div className="flex items-center justify-center h-full text-slate-400">
                    <div className="text-center">
                      <Target className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Waiting for targets...</p>
                    </div>
                  </div>
                )}

                {!gameActive && gameStarted && (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🎯</div>
                      <h3 className="text-xl font-bold mb-2">Attack Complete!</h3>
                      <p className="text-yellow-400 text-lg mb-4">
                        Final Score: {score} | Reward: ₿{Math.floor(score * rewardMultiplier * (clickPower / 10 + 1))}
                      </p>
                      <Button onClick={endGame}>Collect Reward</Button>
                    </div>
                  </div>
                )}
              </div>

              {autoClick && (
                <div className="text-center text-green-400 text-sm">
                  🔬 Quantum Flood Active - Auto-targeting enabled!
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}