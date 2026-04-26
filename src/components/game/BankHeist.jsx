// @ts-nocheck
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { sounds } from '@/lib/sounds';
import { X, Lock, Unlock } from 'lucide-react';
import { formatBTC } from '@/lib/gameData';

const LOCK_SEQUENCES = [
  [3, 7, 1, 9],
  [5, 2, 8, 4],
  [6, 0, 3, 7],
  [1, 4, 9, 2],
  [8, 5, 0, 6],
];

export default function BankHeist({ clickPower, ethUpgrades = {}, onReward, onClose }) {
  const extraShowTime = ethUpgrades['e5'] ? 1000 : 0;
  const extraTime = ethUpgrades['e6'] ? 10 : 0;
  const detectionMult = ethUpgrades['e7'] ? 0.5 : 1;
  const rewardMult = ethUpgrades['e8'] ? 3 : 1;
  const [phase, setPhase] = useState('briefing'); // briefing, hacking, result
  const [currentLock, setCurrentLock] = useState(0);
  const [inputSequence, setInputSequence] = useState([]);
  const [targetSequence, setTargetSequence] = useState(LOCK_SEQUENCES[0]);
  const [showTarget, setShowTarget] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30 + extraTime);
  const [detectionLevel, setDetectionLevel] = useState(0);
  const [locksOpened, setLocksOpened] = useState(0);
  const [failed, setFailed] = useState(false);

  // Show sequence briefly then hide
  useEffect(() => {
    if (phase !== 'hacking') return;
    setShowTarget(true);
    const timer = setTimeout(() => setShowTarget(false), 2000 - currentLock * 200 + extraShowTime);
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

  const handleDigit = useCallback((digit) => {
    if (phase !== 'hacking') return;
    const newInput = [...inputSequence, digit];
    setInputSequence(newInput);

    if (newInput.length === targetSequence.length) {
      const correct = newInput.every((d, i) => d === targetSequence[i]);
      if (correct) {
        const nextLock = currentLock + 1;
        setLocksOpened(prev => prev + 1);
        if (nextLock >= LOCK_SEQUENCES.length) {
          setPhase('result');
        } else {
          setCurrentLock(nextLock);
          setTargetSequence(LOCK_SEQUENCES[nextLock]);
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

  const startHeist = () => {
    setPhase('hacking');
    setCurrentLock(0);
    setInputSequence([]);
    setTargetSequence(LOCK_SEQUENCES[0]);
    setTimeLeft(30);
    setDetectionLevel(0);
    setLocksOpened(0);
    setFailed(false);
  };

  const claimReward = () => {
    const reward = locksOpened * clickPower * 20 * rewardMult;
    locksOpened > 0 ? sounds.reward() : sounds.fail();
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
      <div className="w-full max-w-md bg-card border border-destructive/30 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(255,50,50,0.1)]">
        <div className="flex items-center justify-between p-3 border-b border-border/50 bg-secondary/30">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-destructive" />
            <span className="font-display text-sm font-bold text-destructive">Bank Heist</span>
          </div>
          <button onClick={onClose}><X className="w-4 h-4 text-muted-foreground hover:text-foreground" /></button>
        </div>

        {phase === 'briefing' && (
          <div className="p-6 text-center space-y-4">
            <p className="font-display text-lg glow-text">TARGET: Neighbor's Account</p>
            <p className="text-sm text-muted-foreground">
              Memorize the code sequence shown briefly, then enter it on the keypad. 
              Crack {LOCK_SEQUENCES.length} locks before detection hits 100%!
            </p>
            <Button onClick={startHeist} className="bg-destructive text-destructive-foreground font-display">
              Start Heist
            </Button>
          </div>
        )}

        {phase === 'hacking' && (
          <div className="p-4 space-y-4">
            {/* Status */}
            <div className="flex justify-between text-xs">
              <span className="font-display">Lock {currentLock + 1}/{LOCK_SEQUENCES.length}</span>
              <span className="text-destructive font-display">{timeLeft}s</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Detection</span>
                <span>{detectionLevel}%</span>
              </div>
              <Progress value={detectionLevel} className="h-2" />
            </div>

            {/* Code display */}
            <div className="bg-background/50 rounded-lg p-4 text-center border border-border/30">
              {showTarget ? (
                <div className="flex justify-center gap-2">
                  {targetSequence.map((d, i) => (
                    <span key={i} className="w-10 h-10 rounded bg-primary/20 border border-primary/40 flex items-center justify-center font-display text-lg text-primary glow-text">
                      {d}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="flex justify-center gap-2">
                  {targetSequence.map((_, i) => (
                    <span key={i} className={`w-10 h-10 rounded border flex items-center justify-center font-display text-lg ${
                      i < inputSequence.length
                        ? 'bg-primary/20 border-primary/40 text-primary'
                        : 'bg-secondary/30 border-border/30 text-muted-foreground'
                    }`}>
                      {i < inputSequence.length ? inputSequence[i] : '?'}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-5 gap-1.5">
              {[0,1,2,3,4,5,6,7,8,9].map(d => (
                <button
                  key={d}
                  onClick={() => handleDigit(d)}
                  className="h-10 rounded bg-secondary/50 border border-border/30 font-display text-sm hover:bg-primary/20 hover:border-primary/40 transition-colors active:scale-95"
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'result' && (
          <div className="p-6 text-center space-y-4">
            {failed ? (
              <>
                <p className="font-display text-xl text-destructive">DETECTED!</p>
                <p className="text-sm text-muted-foreground">
                  You were caught! But you cracked {locksOpened} locks.
                </p>
              </>
            ) : locksOpened === LOCK_SEQUENCES.length ? (
              <>
                <Unlock className="w-12 h-12 text-primary mx-auto" />
                <p className="font-display text-xl glow-text">HEIST COMPLETE!</p>
              </>
            ) : (
              <>
                <p className="font-display text-xl text-accent">TIME'S UP</p>
                <p className="text-sm text-muted-foreground">Cracked {locksOpened} of {LOCK_SEQUENCES.length} locks</p>
              </>
            )}
            <p className="text-accent font-display text-lg">Reward: ₿{formatBTC(locksOpened * clickPower * 20 * rewardMult)}</p>
            <Button onClick={claimReward} className="bg-primary text-primary-foreground font-display">
              Claim Loot
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}