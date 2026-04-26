import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Wifi, X } from 'lucide-react';
import { sounds } from '@/lib/sounds';
import { formatBTC } from '@/lib/gameData';

export default function WifiHacker({ clickPower, ethUpgrades = {}, onReward, onClose }) {
  const extraTime = (ethUpgrades['e1'] ? 5 : 0);
  const redReduction = (ethUpgrades['e2'] ? 0.2 : 0);
  const rewardMult = (ethUpgrades['e3'] ? 2 : 1);
  const slowPackets = (ethUpgrades['e4'] ? 0.7 : 1);

  const [lines, setLines] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15 + extraTime);
  const [gameOver, setGameOver] = useState(false);
  const nextId = useRef(0);

  useEffect(() => {
    if (gameOver) sounds.fail();
  }, [gameOver]);

  // Spawn lines
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      const isGreen = Math.random() > (0.4 - redReduction);
      setLines(prev => [...prev, {
        id: nextId.current++,
        isGreen,
        y: Math.random() * 80 + 10,
        speed: (2 + Math.random() * 3) * slowPackets,
        x: -10,
      }]);
    }, 400);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Move lines
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setLines(prev => prev
        .map(l => ({ ...l, x: l.x + l.speed }))
        .filter(l => l.x < 110)
      );
    }, 50);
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

  const handleLineClick = useCallback((line) => {
    if (gameOver) return;
    if (line.isGreen) {
      setScore(prev => prev + 1);
    } else {
      setScore(prev => Math.max(0, prev - 2));
    }
    setLines(prev => prev.filter(l => l.id !== line.id));
  }, [gameOver]);

  const claimReward = () => {
    const reward = score * clickPower * 5 * rewardMult;
    sounds.reward();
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
      <div className="w-full max-w-lg bg-card border border-primary/30 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(0,255,65,0.15)]">
        <div className="flex items-center justify-between p-3 border-b border-border/50 bg-secondary/30">
          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-primary" />
            <span className="font-display text-sm font-bold glow-text">WiFi Hacker v3.1</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-accent font-display">Score: {score}</span>
            <span className="text-xs text-destructive font-display">{timeLeft}s</span>
            <button onClick={onClose}><X className="w-4 h-4 text-muted-foreground hover:text-foreground" /></button>
          </div>
        </div>

        {!gameOver ? (
          <>
            <p className="text-center text-xs text-muted-foreground py-2">Click <span className="text-primary">GREEN</span> packets! Avoid <span className="text-destructive">RED</span>!</p>
            <div className="relative h-64 bg-background/50 overflow-hidden cursor-crosshair border-y border-border/30">
              {/* Grid lines */}
              {[20, 40, 60, 80].map(y => (
                <div key={y} className="absolute w-full h-px bg-primary/10" style={{ top: `${y}%` }} />
              ))}
              {/* Data lines */}
              {lines.map(line => (
                <motion.div
                  key={line.id}
                  className={`absolute h-1 rounded-full cursor-pointer ${
                    line.isGreen ? 'bg-primary shadow-[0_0_8px_hsl(120,100%,50%,0.5)]' : 'bg-destructive shadow-[0_0_8px_hsl(0,80%,55%,0.5)]'
                  }`}
                  style={{
                    top: `${line.y}%`,
                    left: `${line.x}%`,
                    width: '40px',
                  }}
                  onClick={() => handleLineClick(line)}
                  whileHover={{ scaleY: 3 }}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="p-8 text-center space-y-4">
            <p className="font-display text-xl glow-text">HACK COMPLETE</p>
            <p className="text-muted-foreground">Packets captured: <span className="text-accent font-bold">{score}</span></p>
            <p className="text-accent font-display text-lg">Reward: ₿{formatBTC(score * clickPower * 5 * rewardMult)}</p>
            <Button onClick={claimReward} className="bg-primary text-primary-foreground font-display">
              Claim Crypto
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}