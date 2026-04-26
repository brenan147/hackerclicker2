// @ts-nocheck
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { sounds } from '@/lib/sounds';
import { X, Lock, Unlock, Key } from 'lucide-react';
import { formatBTC } from '@/lib/gameData';

const SYMBOL_SEQUENCES = [
  ['🔒', '💰', '🔑', '💻'],
  ['🌐', '📡', '🔐', '💳'],
  ['🖥️', '📊', '🔓', '💎'],
  ['📱', '💾', '🔏', '🏦'],
  ['🛰️', '📈', '🔒', '💰'],
];

export default function EncryptionBreaker({ clickPower, ethUpgrades = {}, onReward, onClose }) {
  const extraShowTime = ethUpgrades['e5'] ? 1000 : 0;
  const extraTime = ethUpgrades['e6'] ? 10 : 0;
  const detectionMult = ethUpgrades['e7'] ? 0.5 : 1;
  const rewardMult = ethUpgrades['e8'] ? 3 : 1;
  const [phase, setPhase] = useState('briefing'); // briefing, hacking, result
  const [currentLock, setCurrentLock] = useState(0);
  const [inputSequence, setInputSequence] = useState([]);
  const [targetSequence, setTargetSequence] = useState(SYMBOL_SEQUENCES[0]);
  const [showTarget, setShowTarget] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30 + extraTime);
  const [detectionLevel, setDetectionLevel] = useState(0);
  const [locksOpened, setLocksOpened] = useState(0);
  const [failed, setFailed] = useState(false);

  // Show sequence briefly then hide
  useEffect(() => {
    if (phase !== 'hacking') return;
    setShowTarget(true);
    const timer = setTimeout(() => setShowTarget(false), 2500 - currentLock * 250 + extraShowTime);
    return () => clearTimeout(timer);
  }, [phase, currentLock]);

  // Timer
  useEffect(() => {
    if (phase !== 'hacking') return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setPhase('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // Detection rises over time
  useEffect(() => {
    if (phase !== 'hacking') return;
    const interval = setInterval(() => {
      setDetectionLevel(prev => {
        const next = prev + 2 * detectionMult;
        if (next >= 100) {
          setFailed(true);
          setPhase('result');
          return 100;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const handleSymbol = useCallback((symbol) => {
    if (phase !== 'hacking') return;
    const newInput = [...inputSequence, symbol];
    setInputSequence(newInput);

    if (newInput.length === targetSequence.length) {
      const correct = newInput.every((s, i) => s === targetSequence[i]);
      if (correct) {
        const nextLock = currentLock + 1;
        setLocksOpened(prev => prev + 1);
        if (nextLock >= SYMBOL_SEQUENCES.length) {
          setPhase('result');
        } else {
          setCurrentLock(nextLock);
          setTargetSequence(SYMBOL_SEQUENCES[nextLock]);
          setInputSequence([]);
        }
      } else {
        setDetectionLevel(prev => Math.min(100, prev + 15 * detectionMult));
        setInputSequence([]);
        setShowTarget(true);
        setTimeout(() => setShowTarget(false), 1000);
      }
    }
  }, [phase, inputSequence, targetSequence, currentLock]);

  const startHacking = () => {
    setPhase('hacking');
    setCurrentLock(0);
    setTargetSequence(SYMBOL_SEQUENCES[0]);
    setInputSequence([]);
    setTimeLeft(30 + extraTime);
    setDetectionLevel(0);
    setLocksOpened(0);
    setFailed(false);
  };

  const claimReward = () => {
    if (failed) {
      onClose();
      return;
    }
    const baseReward = clickPower * 50 * (locksOpened + 1) * rewardMult;
    onReward(baseReward);
    onClose();
  };

  const allSymbols = ['🔒', '💰', '🔑', '💻', '🌐', '📡', '🔐', '💳', '🖥️', '📊', '🔓', '💎', '📱', '💾', '🔏', '🏦', '🛰️', '📈'];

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
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-primary" />
            <h2 className="font-display text-sm font-bold">Encryption Breaker</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 space-y-4">
          {phase === 'briefing' && (
            <>
              <p className="text-sm text-muted-foreground">
                Break through encrypted data layers by memorizing and replicating symbol sequences. Each correct sequence unlocks the next layer.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Time Limit:</span>
                  <span>{30 + extraTime}s</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Detection Risk:</span>
                  <span>High</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Reward:</span>
                  <span>₿{formatBTC(clickPower * 50 * rewardMult)} per layer</span>
                </div>
              </div>
              <Button onClick={startHacking} className="w-full bg-primary text-primary-foreground font-display">
                Start Breaking
              </Button>
            </>
          )}

          {phase === 'hacking' && (
            <>
              {/* Status */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-display">Layer {currentLock + 1}/{SYMBOL_SEQUENCES.length}</span>
                  <span className="text-xs text-muted-foreground">{timeLeft}s</span>
                </div>
                <Progress value={detectionLevel} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Detection: {Math.round(detectionLevel)}%</span>
                  <span>Layers: {locksOpened}</span>
                </div>
              </div>

              {/* Target Sequence */}
              <div className="text-center space-y-2">
                <p className="text-xs text-muted-foreground">Memorize this sequence:</p>
                <div className="flex justify-center gap-2">
                  {targetSequence.map((symbol, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 border border-border rounded flex items-center justify-center text-2xl"
                      animate={showTarget ? { scale: 1 } : { scale: 0.8, opacity: 0.5 }}
                    >
                      {showTarget ? symbol : '?'}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground text-center">Click the symbols in order:</p>
                <div className="grid grid-cols-6 gap-2">
                  {allSymbols.map((symbol) => (
                    <button
                      key={symbol}
                      onClick={() => handleSymbol(symbol)}
                      className="w-10 h-10 border border-border rounded hover:bg-accent transition-colors text-xl"
                    >
                      {symbol}
                    </button>
                  ))}
                </div>
                <div className="flex justify-center gap-1">
                  {inputSequence.map((symbol, i) => (
                    <div key={i} className="w-8 h-8 border border-border rounded flex items-center justify-center text-lg">
                      {symbol}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {phase === 'result' && (
            <>
              <div className="text-center space-y-2">
                {failed ? (
                  <>
                    <Unlock className="w-12 h-12 text-destructive mx-auto" />
                    <h3 className="font-display text-lg font-bold text-destructive">Detected!</h3>
                    <p className="text-sm text-muted-foreground">The encryption held. Try again later.</p>
                  </>
                ) : (
                  <>
                    <Unlock className="w-12 h-12 text-primary mx-auto" />
                    <h3 className="font-display text-lg font-bold text-primary">Success!</h3>
                    <p className="text-sm text-muted-foreground">
                      Broke through {locksOpened} layers of encryption.
                    </p>
                    <p className="text-sm font-bold">
                      Reward: ₿{formatBTC(clickPower * 50 * (locksOpened + 1) * rewardMult)}
                    </p>
                  </>
                )}
              </div>
              <Button onClick={claimReward} className="w-full bg-primary text-primary-foreground font-display">
                {failed ? 'Close' : 'Claim Reward'}
              </Button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}