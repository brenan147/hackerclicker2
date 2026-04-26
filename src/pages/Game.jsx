import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import useGameState from '@/lib/useGameState';
import MatrixRain from '@/components/game/MatrixRain';
import BitcoinClicker from '@/components/game/BitcoinClicker';
import UpgradeShop from '@/components/game/UpgradeShop';
import MinigamePanel from '@/components/game/MinigamePanel';
import StatsBar from '@/components/game/StatsBar';
import WifiHacker from '@/components/game/WifiHacker';
import BankHeist from '@/components/game/BankHeist';
import FirewallDefense from '@/components/game/FirewallDefense';
import EncryptionBreaker from '@/components/game/EncryptionBreaker';
import EthShop from '@/components/game/EthShop';
import ModMenu from '@/components/ModMenu';
import { Button } from '@/components/ui/button';
import { RotateCcw, Music, Music2 } from 'lucide-react';
import { formatBTC } from '@/lib/gameData';

const COOLDOWN_TIME = 30;

export default function Game() {
  const game = useGameState();
  const playerRef = useRef(null);
  const [activeMinigame, setActiveMinigame] = useState(null);
  const [cooldowns, setCooldowns] = useState({ wifi: 0, bank: 0, firewall: 0, encryption: 0 });
  const [showModMenu, setShowModMenu] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [showMusicPlayer, setShowMusicPlayer] = useState(true);
  const [keySequence, setKeySequence] = useState('');

  useEffect(() => {
    const initYTPlayer = () => {
      if (window.YT && !playerRef.current) {
        playerRef.current = new window.YT.Player('yt-player', {
          height: '360',
          width: '640',
          videoId: 'PIBMuKXsvKE',
          playerVars: {
            autoplay: 0,
            controls: 1,
          },
          events: {
            onReady: () => {},
          },
        });
      }
    };

    if (window.YT && window.YT.Player) {
      initYTPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initYTPlayer;
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCooldowns(prev => ({
        wifi: Math.max(0, prev.wifi - 1),
        bank: Math.max(0, prev.bank - 1),
        firewall: Math.max(0, prev.firewall - 1),
        encryption: Math.max(0, prev.encryption - 1),
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toUpperCase();
      setKeySequence(prev => {
        const newSeq = (prev + key).slice(-10);
        if (newSeq.includes('TESTER')) {
          setShowModMenu(true);
          return '';
        }
        if (newSeq.includes('MONEY')) {
          game.addBtc(1000);
          return '';
        }
        if (newSeq.includes('ETH')) {
          game.setEth(game.eth + 10);
          return '';
        }
        return newSeq;
      });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [game]);

  const toggleMusic = useCallback(() => {
    if (playerRef.current) {
      if (musicPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
      setMusicPlaying(prev => !prev);
    }
  }, [musicPlaying]);

  const openMinigame = useCallback((name) => {
    setActiveMinigame(name);
  }, []);

  const closeMinigame = useCallback(() => {
    if (activeMinigame) {
      setCooldowns(prev => ({ ...prev, [activeMinigame]: COOLDOWN_TIME }));
    }
    setActiveMinigame(null);
  }, [activeMinigame]);

  const handleReward = useCallback((amount) => {
    game.addBtc(amount);
  }, [game.addBtc]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden scanline">
      <MatrixRain />

      <div className="relative z-10 max-w-5xl mx-auto px-3 py-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-display text-lg md:text-xl font-black glow-text tracking-widest">
              CRYPTO//HACKER
            </h1>
            <p className="text-xs text-muted-foreground">v1.337 • Total mined: ₿{formatBTC(game.totalBtc)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMusic}
              className="text-muted-foreground hover:text-primary flex items-center gap-2 rounded-lg px-3 py-2 text-sm border border-border/20 hover:border-primary/40 bg-background/80"
            >
              {musicPlaying ? <Music2 className="w-5 h-5" /> : <Music className="w-5 h-5" />}
              <span className="font-medium">{musicPlaying ? 'Music On' : 'Music Off'}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMusicPlayer(prev => !prev)}
              className="text-muted-foreground hover:text-primary rounded-lg px-3 py-2 text-sm border border-border/20 hover:border-primary/40 bg-background/80"
            >
              {showMusicPlayer ? 'Hide Player' : 'Show Player'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={game.resetGame}
              className="text-muted-foreground hover:text-destructive text-xs"
            >
              <RotateCcw className="w-3 h-3 mr-1" /> Reset
            </Button>
          </div>
        </div>

        <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur p-4 mb-4">
          <div className={`w-full aspect-video overflow-hidden rounded-xl ${showMusicPlayer ? '' : 'hidden'}`}>
            <div id="yt-player" className="w-full h-full" />
          </div>
          {!showMusicPlayer && (
            <p className="text-sm text-muted-foreground">
              Music player hidden. Click "Show Player" to reveal it again.
            </p>
          )}
        </div>

        <StatsBar
          clickPower={game.clickPower}
          bps={game.bps}
          totalClicks={game.totalClicks}
          totalBtc={game.totalBtc}
          firewallLevel={game.firewallLevel}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="space-y-4">
            <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur p-4">
              <BitcoinClicker
                btc={game.btc}
                clickPower={game.clickPower}
                bps={game.bps}
                onClick={game.click}
                eth={game.eth}
                ethUnlocked={game.firewallLevel >= 2}
              />
            </div>
            <MinigamePanel
              onOpenWifi={() => openMinigame('wifi')}
              onOpenBank={() => openMinigame('bank')}
              onOpenFirewall={() => openMinigame('firewall')}
              onOpenEncryption={() => openMinigame('encryption')}
              cooldowns={cooldowns}
            />
            <button
              onClick={game.upgradeFirewall}
              className="w-full p-3 rounded-lg border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 transition-colors text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-display text-xs font-bold text-blue-400">🛡️ Upgrade Firewall</span>
                  <p className="text-xs text-muted-foreground">Level {game.firewallLevel} → {game.firewallLevel + 1}</p>
                </div>
                <span className="font-display text-xs text-accent">
                  ₿{formatBTC(Math.floor(500 * Math.pow(2, game.firewallLevel)))}
                </span>
              </div>
            </button>
          </div>

          <div className="space-y-4">
            <UpgradeShop
              btc={game.btc}
              upgrades={game.upgrades}
              onBuy={game.buyUpgrade}
            />
            <EthShop
              eth={game.eth}
              ethUpgrades={game.ethUpgrades}
              onBuy={game.buyEthUpgrade}
              firewallLevel={game.firewallLevel}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeMinigame === 'wifi' && (
          <WifiHacker
            clickPower={game.clickPower}
            ethUpgrades={game.ethUpgrades}
            onReward={handleReward}
            onClose={closeMinigame}
          />
        )}
        {activeMinigame === 'bank' && (
          <BankHeist
            clickPower={game.clickPower}
            ethUpgrades={game.ethUpgrades}
            onReward={handleReward}
            onClose={closeMinigame}
          />
        )}
        {activeMinigame === 'firewall' && (
          <FirewallDefense
            clickPower={game.clickPower}
            firewallLevel={game.firewallLevel}
            ethUpgrades={game.ethUpgrades}
            onReward={handleReward}
            onClose={closeMinigame}
          />
        )}
        {activeMinigame === 'encryption' && (
          <EncryptionBreaker
            clickPower={game.clickPower}
            ethUpgrades={game.ethUpgrades}
            onReward={handleReward}
            onClose={closeMinigame}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showModMenu && (
          <ModMenu game={game} onClose={() => setShowModMenu(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
