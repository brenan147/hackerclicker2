import { useState, useEffect, useCallback, useRef } from 'react';
import { CLICK_UPGRADES, PASSIVE_UPGRADES, ETH_UPGRADES, getUpgradeCost, DARK_WEB_ITEMS, ACHIEVEMENTS, RANDOM_EVENTS } from './gameData';

const SAVE_KEY = 'hacker_clicker_save';

function loadGame() {
  const saved = localStorage.getItem(SAVE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (error) {
      console.error('Failed to parse saved game state:', error);
      localStorage.removeItem(SAVE_KEY);
      return null;
    }
  }
  return null;
}

function getDefaultState() {
  return {
    btc: 0,
    totalBtc: 0,
    eth: 0,
    totalEth: 0,
    clickPower: 1,
    bps: 0,
    upgrades: {},
    ethUpgrades: {},
    totalClicks: 0,
    clicksSinceLastEth: 0,
    hackAttempts: 0,
    firewallLevel: 0,
    // New features
    darkWebItems: {},
    achievements: {},
    activeEvents: [],
    eventCooldown: 0,
    gameStartTime: Date.now(),
    maxBtcHeld: 0,
    darkWebPurchases: 0,
    perfectHeistCount: 0,
    tempEffects: {},
  };
}

export default function useGameState() {
  const [state, setState] = useState(() => loadGame() || getDefaultState());
  const stateRef = useRef(state);
  stateRef.current = state;

  // Save game every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      localStorage.setItem(SAVE_KEY, JSON.stringify(stateRef.current));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Passive income tick
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        if (prev.bps <= 0) return prev;
        const gain = prev.bps / 20; // 50ms tick = 20 ticks/sec
        return { ...prev, btc: prev.btc + gain, totalBtc: prev.totalBtc + gain };
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const click = useCallback(() => {
    setState(prev => {
      const ethUnlocked = prev.firewallLevel >= 2;
      const newClicksSince = prev.clicksSinceLastEth + 1;
      let ethGain = 0;
      let resetClicksSince = newClicksSince;

      if (ethUnlocked && newClicksSince >= 5) {
        if (Math.random() < 0.05) {
          ethGain = 1;
        }
        resetClicksSince = 0;
      }

      return {
        ...prev,
        btc: prev.btc + prev.clickPower,
        totalBtc: prev.totalBtc + prev.clickPower,
        totalClicks: prev.totalClicks + 1,
        clicksSinceLastEth: resetClicksSince,
        eth: prev.eth + ethGain,
        totalEth: prev.totalEth + ethGain,
      };
    });
  }, []);

  const buyUpgrade = useCallback((upgradeId) => {
    setState(prev => {
      const allUpgrades = [...CLICK_UPGRADES, ...PASSIVE_UPGRADES];
      const upgrade = allUpgrades.find(u => u.id === upgradeId);
      if (!upgrade) return prev;

      const owned = prev.upgrades[upgradeId] || 0;
      const cost = getUpgradeCost(upgrade.baseCost, upgrade.costMult, owned);
      if (prev.btc < cost) return prev;

      const newUpgrades = { ...prev.upgrades, [upgradeId]: owned + 1 };
      let newClickPower = prev.clickPower;
      let newBps = prev.bps;

      if (upgrade.clickBonus) newClickPower += upgrade.clickBonus;
      if (upgrade.bpsBonus) newBps += upgrade.bpsBonus;

      return {
        ...prev,
        btc: prev.btc - cost,
        upgrades: newUpgrades,
        clickPower: newClickPower,
        bps: newBps,
      };
    });
  }, []);

  const addBtc = useCallback((amount) => {
    setState(prev => ({
      ...prev,
      btc: prev.btc + amount,
      totalBtc: prev.totalBtc + amount,
    }));
  }, []);

  const spendBtc = useCallback((amount) => {
    setState(prev => {
      if (prev.btc < amount) return prev;
      return { ...prev, btc: prev.btc - amount };
    });
    return true;
  }, []);

  const buyEthUpgrade = useCallback((upgradeId) => {
    setState(prev => {
      const upgrade = ETH_UPGRADES.find(u => u.id === upgradeId);
      if (!upgrade) return prev;
      const owned = prev.ethUpgrades[upgradeId] || 0;
      if (owned > 0) return prev; // one-time purchase
      if (prev.eth < upgrade.baseCost) return prev;
      return {
        ...prev,
        eth: prev.eth - upgrade.baseCost,
        ethUpgrades: { ...prev.ethUpgrades, [upgradeId]: 1 },
      };
    });
  }, []);

  const upgradeFirewall = useCallback(() => {
    setState(prev => {
      const cost = Math.floor(500 * Math.pow(2, prev.firewallLevel));
      if (prev.btc < cost) return prev;
      return {
        ...prev,
        btc: prev.btc - cost,
        firewallLevel: prev.firewallLevel + 1,
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    localStorage.removeItem(SAVE_KEY);
    setState(getDefaultState());
  }, []);

  // Mod functions for testing
  const setBtc = useCallback((amount) => {
    setState(prev => ({ ...prev, btc: amount }));
  }, []);

  const setEth = useCallback((amount) => {
    setState(prev => ({ ...prev, eth: amount }));
  }, []);

  const setClickPower = useCallback((power) => {
    setState(prev => ({ ...prev, clickPower: power }));
  }, []);

  const setBps = useCallback((bps) => {
    setState(prev => ({ ...prev, bps: bps }));
  }, []);

  const setFirewallLevel = useCallback((level) => {
    setState(prev => ({ ...prev, firewallLevel: level }));
  }, []);

  const unlockAllUpgrades = useCallback(() => {
    setState(prev => {
      const newUpgrades = {};
      [...CLICK_UPGRADES, ...PASSIVE_UPGRADES].forEach(u => {
        newUpgrades[u.id] = 10;
      });
      let newClickPower = 1;
      let newBps = 0;
      [...CLICK_UPGRADES, ...PASSIVE_UPGRADES].forEach(u => {
        for (let i = 0; i < 10; i++) {
          if (u.clickBonus) newClickPower += u.clickBonus;
          if (u.bpsBonus) newBps += u.bpsBonus;
        }
      });
      return {
        ...prev,
        upgrades: newUpgrades,
        clickPower: newClickPower,
        bps: newBps,
      };
    });
  }, []);

  const buyDarkWebItem = useCallback((itemId) => {
    setState(prev => {
      const item = DARK_WEB_ITEMS.find(i => i.id === itemId);
      if (!item || prev.btc < item.price) return prev;

      let newState = { ...prev, btc: prev.btc - item.price, darkWebPurchases: prev.darkWebPurchases + 1 };

      if (item.effect.instantBtc) {
        newState.btc += item.effect.instantBtc;
        newState.totalBtc += item.effect.instantBtc;
      }
      if (item.effect.permanentBps) {
        newState.bps += item.effect.permanentBps;
      }

      return newState;
    });
  }, []);

  const checkAchievements = useCallback(() => {
    setState(prev => {
      const newAchievements = { ...prev.achievements };
      let newBtc = prev.btc;
      let newEth = prev.eth;
      let newBps = prev.bps;
      let newClickPower = prev.clickPower;

      ACHIEVEMENTS.forEach(achievement => {
        if (!newAchievements[achievement.id]) {
          let unlocked = false;

          if (achievement.requirement.totalClicks && prev.totalClicks >= achievement.requirement.totalClicks) unlocked = true;
          if (achievement.requirement.totalBtc && prev.totalBtc >= achievement.requirement.totalBtc) unlocked = true;
          if (achievement.requirement.firewallLevel && prev.firewallLevel >= achievement.requirement.firewallLevel) unlocked = true;
          if (achievement.requirement.hackAttempts && prev.hackAttempts >= achievement.requirement.hackAttempts) unlocked = true;

          if (unlocked) {
            newAchievements[achievement.id] = true;
            if (achievement.reward.btc) newBtc += achievement.reward.btc;
            if (achievement.reward.eth) newEth += achievement.reward.eth;
            if (achievement.reward.bps) newBps += achievement.reward.bps;
            if (achievement.reward.clickPower) newClickPower += achievement.reward.clickPower;
          }
        }
      });

      return {
        ...prev,
        achievements: newAchievements,
        btc: newBtc,
        eth: newEth,
        bps: newBps,
        clickPower: newClickPower,
      };
    });
  }, []);

  const triggerRandomEvent = useCallback(() => {
    setState(prev => {
      if (prev.eventCooldown > 0) return prev;

      const availableEvents = RANDOM_EVENTS.filter(event => Math.random() < event.probability);
      if (availableEvents.length === 0) return prev;

      const event = availableEvents[Math.floor(Math.random() * availableEvents.length)];
      let newState = { ...prev, eventCooldown: 300 };

      if (event.effect.rewardMult) {
        newState.activeEvents = [...newState.activeEvents, {
          ...event,
          startTime: Date.now(),
          endTime: Date.now() + (event.duration * 1000)
        }];
      } else if (event.effect.instantBtc) {
        newState.btc += event.effect.instantBtc;
        newState.totalBtc += event.effect.instantBtc;
      } else if (event.effect.firewallLevel) {
        newState.firewallLevel = Math.max(0, newState.firewallLevel + event.effect.firewallLevel);
      } else if (event.effect.btcLossPercent) {
        const loss = Math.floor(newState.btc * event.effect.btcLossPercent);
        newState.btc = Math.max(0, newState.btc - loss);
      }

      return newState;
    });
  }, []);

  useEffect(() => {
    setState(prev => ({
      ...prev,
      maxBtcHeld: Math.max(prev.maxBtcHeld, prev.btc)
    }));
  }, [state.btc]);

  useEffect(() => {
    const interval = setInterval(checkAchievements, 5000);
    return () => clearInterval(interval);
  }, [checkAchievements]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.01) {
        triggerRandomEvent();
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [triggerRandomEvent]);

  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        const now = Date.now();
        return {
          ...prev,
          eventCooldown: Math.max(0, prev.eventCooldown - 1),
          activeEvents: prev.activeEvents.filter(event => event.endTime > now),
          tempEffects: Object.fromEntries(
            Object.entries(prev.tempEffects).filter(([_, effect]) => effect.expires > now)
          )
        };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    ...state,
    click,
    buyUpgrade,
    buyEthUpgrade,
    addBtc,
    spendBtc,
    upgradeFirewall,
    resetGame,
    setBtc,
    setEth,
    setClickPower,
    setBps,
    setFirewallLevel,
    unlockAllUpgrades,
    buyDarkWebItem,
    checkAchievements,
    triggerRandomEvent,
  };
}