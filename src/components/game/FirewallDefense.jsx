// @ts-nocheck
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { sounds } from '@/lib/sounds';
import { X, Shield, ShieldAlert } from 'lucide-react';
import { formatBTC } from '@/lib/gameData';

export default function FirewallDefense({ clickPower, firewallLevel, ethUpgrades = {}, onReward, onClose }) {
  const startHp = ethUpgrades['e9'] ? 150 : 100;
  const autoKillInterval = ethUpgrades['e10'] ? 3000 : null;
  const extraTime = ethUpgrades['e11'] ? 10 : 0;
  const rewardMult = ethUpgrades['e12'] ? 4 : 1;

  const [threats, setThreats] = useState([]);
  const [health, setHealth] = useState(startHp);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20 + extraTime);
  const [gameOver, setGameOver] = useState(false);
  const nextId = useRef(0);
  const baseDefense = 10 + firewallLevel * 5;

  // Spawn threats
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      const types = ['🐛', '🦠', '💀', '👾', '🔓'];
      setThreats(prev => [...prev, {
        id: nextId.current++,
        type: types[Math.floor(Math.random() * types.length)],
        x: Math.random() * 80 + 10,
        y: -5,
        speed: 1 + Math.random() * 2,
        hp: 1,
      }]);
    }, 600 - Math.min(timeLeft < 10 ? 200 : 0, 200));
    return () => clearInterval(interval);
  }, [gameOver, timeLeft]);

  // Move threats down
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setThreats(prev => {
        const alive = [];
        let damage = 0;
        for (const t of prev) {
          const newY = t.y + t.speed;
          if (newY >= 95) {
            damage += 10;
          } else {
            alive.push({ ...t, y: newY });
          }
        }
        if (damage > 0) {
          setHealth(h => {
            const next = Math.max(0, h - damage);
            if (next <= 0) setGameOver(true);
            return next;
          });
        }
        return alive;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Timer
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Auto-turret: auto-kill one threat every N seconds
  useEffect(() => {
    if (!autoKillInterval || gameOver) return;
    const interval = setInterval(() => {
      setThreats(prev => {
        if (prev.length === 0) return prev;
        setScore(s => s + 1);
        return prev.slice(1);
      });
    }, autoKillInterval);
    return () => clearInterval(interval);
  }, [autoKillInterval, gameOver]);

  const handleThreatClick = useCallback((id) => {
    if (gameOver) return;
    setThreats(prev => prev.filter(t => t.id !== id));
    setScore(prev => prev + 1);
  }, [gameOver]);

  const claimReward = () => {
    const bonus = health > 50 ? 2 : 1;
    const reward = score * clickPower * 3 * bonus * rewardMult;
    health > 0 ? sounds.reward() : sounds.fail();
    onReward(reward);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-lg bg-card border border-blue-500/30 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(50,100,255,0.15)]">
        <div className="flex items-center justify-between p-3 border-b border-border/50 bg-secondary/30">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="font-display text-sm font-bold text-blue-400">Firewall Defense</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-primary font-display">Blocked: {score}</span>
            <span className="text-xs text-destructive font-display">{timeLeft}s</span>
            <button onClick={onClose}><X className="w-4 h-4 text-muted-foreground hover:text-foreground" /></button>
          </div>
        </div>

        {!gameOver ? (
          <div className="space-y-0">
            {/* Health bar */}
            <div className="px-3 py-2 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-blue-400" />
              <Progress value={health} className="h-2 flex-1" />
              <span className="text-xs font-display">{health}%</span>
            </div>
            <p className="text-center text-xs text-muted-foreground pb-1">Click threats before they reach your firewall!</p>

            {/* Game field */}
            <div className="relative h-64 bg-background/50 overflow-hidden cursor-crosshair border-y border-border/30">
              {/* Firewall line */}
              <div className="absolute bottom-0 w-full h-1 bg-blue-500/50 shadow-[0_0_10px_rgba(50,100,255,0.5)]" />
              
              {/* Grid */}
              {[25, 50, 75].map(y => (
                <div key={y} className="absolute w-full h-px bg-blue-500/5" style={{ top: `${y}%` }} />
              ))}

              {/* Threats */}
              {threats.map(t => (
                <motion.button
                  key={t.id}
                  onClick={() => handleThreatClick(t.id)}
                  className="absolute text-2xl hover:scale-125 transition-transform active:scale-90"
                  style={{ left: `${t.x}%`, top: `${t.y}%` }}
                  whileTap={{ scale: 0.5 }}
                >
                  {t.type}
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-6 text-center space-y-4">
            {health > 0 ? (
              <>
                <Shield className="w-12 h-12 text-blue-400 mx-auto" />
                <p className="font-display text-xl text-blue-400">DEFENSE SUCCESSFUL</p>
                <p className="text-sm text-muted-foreground">
                  Threats neutralized: {score} • System integrity: {health}%
                </p>
              </>
            ) : (
              <>
                <ShieldAlert className="w-12 h-12 text-destructive mx-auto" />
                <p className="font-display text-xl text-destructive">FIREWALL BREACHED</p>
                <p className="text-sm text-muted-foreground">You still blocked {score} threats</p>
              </>
            )}
            <p className="text-accent font-display text-lg">
              Reward: ₿{formatBTC(score * clickPower * 3 * (health > 50 ? 2 : 1) * rewardMult)}
            </p>
            <Button onClick={claimReward} className="bg-primary text-primary-foreground font-display">
              Collect Bounty
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}