"use strict";

const adventureSound = (() => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const button = document.getElementById("sound-toggle");
  const preference = "word-champion-sound-enabled";
  let enabled = true;
  let context;
  let output;
  let noiseBuffer;

  try {
    enabled = localStorage.getItem(preference) !== "false";
  } catch {}

  function renderToggle() {
    button.setAttribute("aria-pressed", String(enabled));
    button.textContent = enabled ? "音效开启" : "音效关闭";
  }

  function ready() {
    if (!enabled || !AudioContext) return null;
    try {
      if (!context) {
        context = new AudioContext();
        output = context.createGain();
        output.gain.value = 0.72;
        output.connect(context.destination);
      }
      if (context.state !== "running") context.resume().catch(() => {});
      return context;
    } catch {
      return null;
    }
  }

  function tone(at, duration, from, to, peak, type = "sine") {
    const osc = context.createOscillator();
    const envelope = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(to, at + duration);
    envelope.gain.setValueAtTime(0.001, at);
    envelope.gain.linearRampToValueAtTime(peak, at + 0.006);
    envelope.gain.exponentialRampToValueAtTime(0.001, at + duration);
    osc.connect(envelope).connect(output);
    osc.start(at);
    osc.stop(at + duration);
  }

  function noise(at, duration, frequency, peak) {
    if (!noiseBuffer) {
      noiseBuffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.25), context.sampleRate);
      const samples = noiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();
    source.buffer = noiseBuffer;
    filter.type = "lowpass";
    filter.frequency.value = frequency;
    envelope.gain.setValueAtTime(peak, at);
    envelope.gain.exponentialRampToValueAtTime(0.001, at + duration);
    source.connect(filter).connect(envelope).connect(output);
    source.start(at);
    source.stop(at + duration);
  }

  function play(cue) {
    if (!ready()) return;
    const at = context.currentTime + 0.008;
    switch (cue) {
      case "flip":
        noise(at, 0.10, 2350, 0.10);
        break;
      case "piece":
        tone(at, 0.075, 610, 370, 0.09, "triangle");
        break;
      case "wrong":
        tone(at, 0.15, 280, 168, 0.14, "triangle");
        break;
      case "pop":
        noise(at, 0.105, 1650, 0.27);
        tone(at, 0.11, 255, 79, 0.22);
        break;
      case "chest":
        tone(at, 0.085, 940, 500, 0.11, "triangle");
        tone(at + 0.072, 0.22, 1210, 1110, 0.15);
        break;
      case "potion":
        tone(at, 0.10, 350, 680, 0.10);
        tone(at + 0.075, 0.125, 510, 970, 0.085);
        break;
      case "train":
        noise(at, 0.13, 1100, 0.095);
        tone(at + 0.045, 0.21, 340, 315, 0.12, "triangle");
        break;
      case "clear":
        tone(at, 0.30, 880, 818, 0.14);
        tone(at + 0.025, 0.36, 1370, 1300, 0.085);
        tone(at + 0.075, 0.27, 2060, 1850, 0.05);
        break;
      default:
        tone(at, 0.16, 785, 730, 0.15);
        tone(at, 0.14, 1485, 1390, 0.055);
    }
  }

  button.disabled = !AudioContext;
  renderToggle();
  button.addEventListener("click", () => {
    enabled = !enabled;
    if (output) output.gain.value = enabled ? 0.72 : 0;
    try {
      localStorage.setItem(preference, String(enabled));
    } catch {}
    renderToggle();
    if (enabled) play("piece");
  });

  return { ready, play };
})();
