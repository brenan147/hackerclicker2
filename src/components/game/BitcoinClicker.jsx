// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatBTC } from '@/lib/gameData';
import { sounds } from '@/lib/sounds';

export default function BitcoinClicker({ btc, clickPower, bps, onClick, eth, ethUnlocked }) {
  const [floatingNums, setFloatingNums] = useState([]);
  const [isPressed, setIsPressed] = useState(false);
  const prevEthRef = useRef(eth);
  const nextId = useRef(0);

  // Detect ETH drop
  useEffect(() => {
    if (ethUnlocked && eth > prevEthRef.current) {
      sounds.ethDrop();
      // Spawn multiple sparkle particles around the coin
      const count = 4 + Math.floor(Math.random() * 3);
      const newParticles = Array.from({ length: count }, () => ({
        id: nextId.current++,
        x: 50 + (Math.random() - 0.5) * 120,
        y: 50 + (Math.random() - 0.5) * 80,
        isEth: true,
        drift: (Math.random() - 0.5) * 40,
      }));
      setFloatingNums(prev => [...prev, ...newParticles]);
      setTimeout(() => {
        const ids = newParticles.map(p => p.id);
        setFloatingNums(prev => prev.filter(n => !ids.includes(n.id)));
      }, 1600);
    }
    prevEthRef.current = eth;
  }, [eth, ethUnlocked]);

  const handleClick = (e) => {
    onClick();
    sounds.click();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = nextId.current++;
    setFloatingNums(prev => [...prev, { id, x, y, isEth: false, drift: (Math.random() - 0.5) * 20 }]);
    setTimeout(() => {
      setFloatingNums(prev => prev.filter(n => n.id !== id));
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      {/* Stats */}
      <div className="text-center space-y-1">
        <h1 className="font-display text-3xl md:text-5xl font-black glow-text-gold tracking-wider">
          ₿ {formatBTC(btc)}
        </h1>
        <p className="text-muted-foreground text-sm">
          {formatBTC(bps)} BTC/sec • +{formatBTC(clickPower)}/click
        </p>
      </div>

      {/* Bitcoin Button */}
      <div className="relative select-none" onClick={handleClick}>
        <motion.div
          className="cursor-pointer relative"
          whileTap={{ scale: 0.9 }}
          onMouseDown={() => setIsPressed(true)}
          onMouseUp={() => setIsPressed(false)}
          onMouseLeave={() => setIsPressed(false)}
        >
          <div className={`w-36 h-36 md:w-48 md:h-48 rounded-full flex items-center justify-center 
            bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-600
            shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_50px_rgba(245,158,11,0.6)]
            transition-shadow duration-300 bitcoin-pulse border-2 border-yellow-300/50
            ${isPressed ? 'brightness-125' : ''}`}>
            <span className="text-6xl md:text-8xl font-bold text-yellow-900 select-none" style={{ fontFamily: 'serif' }}>₿</span>
          </div>
          {/* Ring animation on click */}
          <AnimatePresence>
            {isPressed && (
              <motion.div
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 1.5, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 rounded-full border-2 border-yellow-400"
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Floating numbers */}
        <AnimatePresence>
          {floatingNums.map(n => (
            n.isEth ? (
              <motion.div
                key={n.id}
                className="absolute top-0 pointer-events-none font-display font-bold select-none"
                style={{ left: n.x - 20, top: n.y }}
                initial={{ opacity: 1, y: 0, x: 0, scale: 0.6 }}
                animate={{
                  opacity: [1, 1, 0],
                  y: -100,
                  x: n.drift,
                  scale: [0.6, 1.4, 1.1],
                  filter: [
                    'drop-shadow(0 0 4px rgba(168,85,247,0.6))',
                    'drop-shadow(0 0 14px rgba(168,85,247,1))',
                    'drop-shadow(0 0 2px rgba(168,85,247,0))',
                  ],
                }}
                transition={{ duration: 1.5, ease: [0.2, 0.8, 0.4, 1] }}
              >
                <span className="text-purple-300 text-base">+1 Ξ</span>
              </motion.div>
            ) : (
              <motion.div
                key={n.id}
                initial={{ opacity: 1, y: 0, x: 0 }}
                animate={{ opacity: 0, y: -70, x: n.drift }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="absolute top-0 pointer-events-none font-display font-bold text-base glow-text-gold text-accent"
                style={{ left: n.x - 20, top: n.y }}
              >
                +{formatBTC(clickPower)}
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      <p className="text-xs text-muted-foreground tracking-widest uppercase">[ click to mine ]</p>
      {ethUnlocked && (
        <div className="flex items-center gap-1.5 text-xs text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full px-3 py-1">
          <span>Ξ</span>
          <span className="font-display font-bold">{eth}</span>
          <span className="text-purple-400/60">ETH • 5% per 5 clicks</span>
        </div>
      )}
    </div>
  );
}