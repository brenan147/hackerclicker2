// Upgrade definitions
export const CLICK_UPGRADES = [
  { id: 'c1', name: 'Better Mouse', desc: 'Ergonomic clicking', clickBonus: 1, baseCost: 15, costMult: 1.15, icon: '🖱️' },
  { id: 'c2', name: 'Auto-Clicker Script', desc: 'Basic bot assistance', clickBonus: 2, baseCost: 100, costMult: 1.15, icon: '🤖' },
  { id: 'c3', name: 'Keyboard Macro', desc: 'Rapid-fire inputs', clickBonus: 5, baseCost: 500, costMult: 1.15, icon: '⌨️' },
  { id: 'c4', name: 'Neural Link', desc: 'Click with your mind', clickBonus: 10, baseCost: 2000, costMult: 1.15, icon: '🧠' },
  { id: 'c5', name: 'Quantum Clicker', desc: 'Click in parallel universes', clickBonus: 25, baseCost: 10000, costMult: 1.15, icon: '⚛️' },
  { id: 'c6', name: 'Time Warp Click', desc: 'Click across timelines', clickBonus: 50, baseCost: 50000, costMult: 1.15, icon: '⏳' },
  { id: 'c7', name: 'Dark Web Optimizer', desc: 'Forbidden click tech', clickBonus: 100, baseCost: 200000, costMult: 1.15, icon: '🕸️' },
  { id: 'c8', name: 'AI Overlord Click', desc: 'Singularity-level clicking', clickBonus: 250, baseCost: 1000000, costMult: 1.15, icon: '👁️' },
];

export const PASSIVE_UPGRADES = [
  { id: 'p1', name: 'USB Miner', desc: '+0.1 BTC/sec', bpsBonus: 0.1, baseCost: 10, costMult: 1.15, icon: '🔌' },
  { id: 'p2', name: 'Old Laptop', desc: '+0.5 BTC/sec', bpsBonus: 0.5, baseCost: 75, costMult: 1.15, icon: '💻' },
  { id: 'p3', name: 'GPU Rig', desc: '+2 BTC/sec', bpsBonus: 2, baseCost: 300, costMult: 1.15, icon: '🖥️' },
  { id: 'p4', name: 'Mining Farm', desc: '+8 BTC/sec', bpsBonus: 8, baseCost: 1200, costMult: 1.15, icon: '🏭' },
  { id: 'p5', name: 'Data Center', desc: '+30 BTC/sec', bpsBonus: 30, baseCost: 5000, costMult: 1.15, icon: '🏢' },
  { id: 'p6', name: 'Quantum Computer', desc: '+100 BTC/sec', bpsBonus: 100, baseCost: 25000, costMult: 1.15, icon: '🔬' },
  { id: 'p7', name: 'Botnet Empire', desc: '+400 BTC/sec', bpsBonus: 400, baseCost: 100000, costMult: 1.15, icon: '🌐' },
  { id: 'p8', name: 'Satellite Array', desc: '+1500 BTC/sec', bpsBonus: 1500, baseCost: 500000, costMult: 1.15, icon: '🛰️' },
  { id: 'p9', name: 'Moon Base Miner', desc: '+5000 BTC/sec', bpsBonus: 5000, baseCost: 2000000, costMult: 1.15, icon: '🌙' },
  { id: 'p10', name: 'Dyson Sphere', desc: '+20000 BTC/sec', bpsBonus: 20000, baseCost: 10000000, costMult: 1.15, icon: '☀️' },
];

// ETH minigame upgrades (cost in ETH)
export const ETH_UPGRADES = [
  // WiFi Hacker upgrades
  { id: 'e1', name: 'Signal Booster', desc: 'WiFi: +5s extra time', game: 'wifi', baseCost: 1, effect: { wifiTime: 5 }, icon: '📡' },
  { id: 'e2', name: 'Packet Filter', desc: 'WiFi: Red packets appear 20% less', game: 'wifi', baseCost: 2, effect: { wifiRedReduction: 0.2 }, icon: '🔍' },
  { id: 'e3', name: 'Turbo Antenna', desc: 'WiFi: 2x reward multiplier', game: 'wifi', baseCost: 5, effect: { wifiRewardMult: 2 }, icon: '📶' },
  { id: 'e4', name: 'Ghost Protocol', desc: 'WiFi: Packets move 30% slower', game: 'wifi', baseCost: 8, effect: { wifiSlowPackets: 0.3 }, icon: '👻' },
  // Bank Heist upgrades
  { id: 'e5', name: 'Insider Info', desc: 'Bank: Code visible 1s longer', game: 'bank', baseCost: 1, effect: { bankShowTime: 1000 }, icon: '🕵️' },
  { id: 'e6', name: 'Faster Fingers', desc: 'Bank: +10s heist time', game: 'bank', baseCost: 2, effect: { bankTime: 10 }, icon: '⚡' },
  { id: 'e7', name: 'EMP Device', desc: 'Bank: Detection rises 50% slower', game: 'bank', baseCost: 5, effect: { bankDetectionMult: 0.5 }, icon: '💥' },
  { id: 'e8', name: 'Master Thief', desc: 'Bank: 3x reward multiplier', game: 'bank', baseCost: 8, effect: { bankRewardMult: 3 }, icon: '💎' },
  // Firewall Defense upgrades
  { id: 'e9', name: 'Armor Plating', desc: 'Defense: Start with 150% HP', game: 'firewall', baseCost: 1, effect: { firewallHp: 150 }, icon: '🛡️' },
  { id: 'e10', name: 'Auto-Turret', desc: 'Defense: Auto-destroys 1 threat/3s', game: 'firewall', baseCost: 2, effect: { firewallAutoKill: 3 }, icon: '🔫' },
  { id: 'e11', name: 'Overclock', desc: 'Defense: +10s defense time', game: 'firewall', baseCost: 5, effect: { firewallTime: 10 }, icon: '⚙️' },
  { id: 'e12', name: 'Black ICE', desc: 'Defense: 4x reward multiplier', game: 'firewall', baseCost: 10, effect: { firewallRewardMult: 4 }, icon: '🧊' },
  // DDoS Attack upgrades
  { id: 'e13', name: 'Botnet Amplifier', desc: 'DDoS: +5s attack time', game: 'ddos', baseCost: 3, effect: { ddosTime: 5 }, icon: '🌐' },
  { id: 'e14', name: 'Traffic Surge', desc: 'DDoS: Targets spawn 30% faster', game: 'ddos', baseCost: 6, effect: { ddosSpawnRate: 0.3 }, icon: '⚡' },
  { id: 'e15', name: 'Zero-Day Exploit', desc: 'DDoS: 3x reward multiplier', game: 'ddos', baseCost: 12, effect: { ddosRewardMult: 3 }, icon: '💀' },
  { id: 'e16', name: 'Quantum Flood', desc: 'DDoS: Auto-click targets', game: 'ddos', baseCost: 20, effect: { ddosAutoClick: true }, icon: '🔬' },
];

// Dark Web Marketplace items
export const DARK_WEB_ITEMS = [
  { id: 'dw1', name: 'Stolen Credit Cards', desc: 'Instant ₿1000', price: 50, effect: { instantBtc: 1000 }, icon: '💳', rarity: 'common' },
  { id: 'dw2', name: 'Zero-Day Exploit', desc: '+50% click power (1 hour)', price: 200, effect: { tempClickMult: 1.5, duration: 3600 }, icon: '🔓', rarity: 'rare' },
  { id: 'dw3', name: 'Quantum Computer Core', desc: '+1000 BPS (permanent)', price: 5000, effect: { permanentBps: 1000 }, icon: '⚛️', rarity: 'epic' },
  { id: 'dw4', name: 'Anonymous Network Access', desc: 'All rewards +25% (24 hours)', price: 1000, effect: { tempRewardMult: 1.25, duration: 86400 }, icon: '🕵️', rarity: 'rare' },
  { id: 'dw5', name: 'Nuclear Launch Codes', desc: 'Instant ₿50000', price: 2500, effect: { instantBtc: 50000 }, icon: '🚀', rarity: 'legendary' },
  { id: 'dw6', name: 'Time Machine', desc: 'Reset all cooldowns', price: 800, effect: { resetCooldowns: true }, icon: '⏰', rarity: 'epic' },
];

// Achievements
export const ACHIEVEMENTS = [
  { id: 'a1', name: 'First Click', desc: 'Click the Bitcoin 1 time', requirement: { totalClicks: 1 }, reward: { btc: 10 }, icon: '👆', unlocked: false },
  { id: 'a2', name: 'Bitcoin Millionaire', desc: 'Mine ₿1,000,000 total', requirement: { totalBtc: 1000000 }, reward: { eth: 5 }, icon: '💰', unlocked: false },
  { id: 'a3', name: 'Firewall Master', desc: 'Reach firewall level 5', requirement: { firewallLevel: 5 }, reward: { btc: 10000 }, icon: '🛡️', unlocked: false },
  { id: 'a4', name: 'Hacking Legend', desc: 'Complete 100 minigames', requirement: { hackAttempts: 100 }, reward: { eth: 10 }, icon: '🎯', unlocked: false },
  { id: 'a5', name: 'Crypto Whale', desc: 'Own ₿10,000 at once', requirement: { maxBtcHeld: 10000 }, reward: { bps: 100 }, icon: '🐋', unlocked: false },
  { id: 'a6', name: 'Speed Runner', desc: 'Reach ₿1000 in under 10 minutes', requirement: { timeTo1000: 600 }, reward: { clickPower: 50 }, icon: '⚡', unlocked: false },
  { id: 'a7', name: 'Dark Web Trader', desc: 'Buy 10 items from dark web', requirement: { darkWebPurchases: 10 }, reward: { btc: 5000 }, icon: '🕸️', unlocked: false },
  { id: 'a8', name: 'Perfect Heist', desc: 'Complete bank heist without detection', requirement: { perfectHeist: true }, reward: { eth: 25 }, icon: '💎', unlocked: false },
];

// Random Events
export const RANDOM_EVENTS = [
  {
    id: 're1',
    name: 'Bitcoin Halving',
    desc: 'Bitcoin rewards halved for 30 seconds!',
    duration: 30,
    effect: { rewardMult: 0.5 },
    probability: 0.1,
    icon: '📉'
  },
  {
    id: 're2',
    name: 'Pump & Dump',
    desc: 'All rewards doubled for 60 seconds!',
    duration: 60,
    effect: { rewardMult: 2.0 },
    probability: 0.05,
    icon: '🚀'
  },
  {
    id: 're3',
    name: 'Security Breach',
    desc: 'Firewall level decreased by 1!',
    duration: 0,
    effect: { firewallLevel: -1 },
    probability: 0.15,
    icon: '🚨'
  },
  {
    id: 're4',
    name: 'Lucky Break',
    desc: 'Instant ₿500 bonus!',
    duration: 0,
    effect: { instantBtc: 500 },
    probability: 0.2,
    icon: '🍀'
  },
  {
    id: 're5',
    name: 'Market Crash',
    desc: 'Lost 10% of current BTC!',
    duration: 0,
    effect: { btcLossPercent: 0.1 },
    probability: 0.1,
    icon: '📈'
  },
  {
    id: 're6',
    name: 'Anonymous Donation',
    desc: 'Received ₿1000 from unknown source!',
    duration: 0,
    effect: { instantBtc: 1000 },
    probability: 0.08,
    icon: '🎁'
  }
];

export function getUpgradeCost(baseCost, costMult, owned) {
  return Math.floor(baseCost * Math.pow(costMult, owned));
}

export function formatBTC(amount) {
  if (amount >= 1e12) return (amount / 1e12).toFixed(2) + 'T';
  if (amount >= 1e9) return (amount / 1e9).toFixed(2) + 'B';
  if (amount >= 1e6) return (amount / 1e6).toFixed(2) + 'M';
  if (amount >= 1e3) return (amount / 1e3).toFixed(2) + 'K';
  return Math.floor(amount).toString();
}

export function formatETH(amount) {
  if (amount >= 1000) return (amount / 1000).toFixed(1) + 'K';
  return amount.toFixed ? amount.toFixed(0) : amount.toString();
}