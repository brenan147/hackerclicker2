// Web Audio API sound engine — no external libraries needed
let ctx = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  return ctx;
}

function playTone({ frequency = 440, type = 'sine', duration = 0.15, gain = 0.2, decay = 0.1, delay = 0 }) {
  const ac = getCtx();
  const osc = ac.createOscillator();
  const gainNode = ac.createGain();
  osc.connect(gainNode);
  gainNode.connect(ac.destination);

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ac.currentTime + delay);
  osc.frequency.exponentialRampToValueAtTime(frequency * 0.5, ac.currentTime + delay + duration);

  gainNode.gain.setValueAtTime(0, ac.currentTime + delay);
  gainNode.gain.linearRampToValueAtTime(gain, ac.currentTime + delay + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + delay + duration + decay);

  osc.start(ac.currentTime + delay);
  osc.stop(ac.currentTime + delay + duration + decay + 0.05);
}

export const sounds = {
  click() {
    playTone({ frequency: 880, type: 'square', duration: 0.04, gain: 0.08, decay: 0.05 });
  },

  ethDrop() {
    // Magical chime: three ascending notes
    playTone({ frequency: 523, type: 'sine', duration: 0.12, gain: 0.25, decay: 0.3, delay: 0 });
    playTone({ frequency: 659, type: 'sine', duration: 0.12, gain: 0.2, decay: 0.3, delay: 0.1 });
    playTone({ frequency: 784, type: 'sine', duration: 0.15, gain: 0.18, decay: 0.4, delay: 0.2 });
  },

  minigameOpen() {
    playTone({ frequency: 300, type: 'sawtooth', duration: 0.08, gain: 0.12, decay: 0.1, delay: 0 });
    playTone({ frequency: 600, type: 'sawtooth', duration: 0.08, gain: 0.1, decay: 0.1, delay: 0.08 });
  },

  reward() {
    // Ascending arpeggio
    [261, 329, 392, 523].forEach((f, i) => {
      playTone({ frequency: f, type: 'triangle', duration: 0.1, gain: 0.2, decay: 0.2, delay: i * 0.07 });
    });
  },

  buy() {
    playTone({ frequency: 440, type: 'triangle', duration: 0.08, gain: 0.15, decay: 0.15, delay: 0 });
    playTone({ frequency: 550, type: 'triangle', duration: 0.08, gain: 0.12, decay: 0.15, delay: 0.07 });
  },

  fail() {
    playTone({ frequency: 200, type: 'sawtooth', duration: 0.2, gain: 0.2, decay: 0.2, delay: 0 });
    playTone({ frequency: 150, type: 'sawtooth', duration: 0.25, gain: 0.15, decay: 0.2, delay: 0.1 });
  },
};