import { useState, useEffect, useCallback, useRef } from 'react';
import { CLICK_UPGRADES, PASSIVE_UPGRADES, ETH_UPGRADES, getUpgradeCost } from './gameData';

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
        newUpgrades[u.id] = 10; // max level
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
  };
}