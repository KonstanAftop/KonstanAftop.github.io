// Soft rain made in the browser, so there is no audio file to load.
// setLevel takes 0 (silent) to 1 and fades there.

const LOOP = 10; // seconds
const SEAM = 0.5; // the end is blended into the start for this long, so the loop has no click
const VOLUME = 0.36;

function rainBuffer(ctx: AudioContext) {
  const rate = ctx.sampleRate;
  const length = LOOP * rate;
  const seam = SEAM * rate;
  const buffer = ctx.createBuffer(2, length, rate);
  for (let channel = 0; channel < 2; channel++) {
    const raw = new Float32Array(length + seam);
    // Pink noise: the steady hush (Paul Kellet's economy filter)
    let a = 0;
    let b = 0;
    let c = 0;
    for (let i = 0; i < raw.length; i++) {
      const white = Math.random() * 2 - 1;
      a = 0.99765 * a + white * 0.099046;
      b = 0.963 * b + white * 0.2965164;
      c = 0.57 * c + white * 1.0526913;
      raw[i] = (a + b + c + white * 0.1848) * 0.05;
    }
    // A few faint drops on top, each a short falling "plip"
    for (let n = 0; n < LOOP * 9; n++) {
      const start = Math.floor(Math.random() * (length - rate * 0.05)) + seam;
      const pitch = 700 + Math.random() * 900;
      const loud = 0.008 + Math.random() ** 3 * 0.03;
      const size = Math.min(rate * 0.05, raw.length - start);
      for (let i = 0; i < size; i++) {
        const t = i / rate;
        raw[start + i] += Math.sin(2 * Math.PI * pitch * t * (1 - t * 4)) * Math.exp(-t * 130) * Math.min(1, t * 400) * loud;
      }
    }
    const out = buffer.getChannelData(channel);
    out.set(raw.subarray(0, length));
    for (let i = 0; i < seam; i++) {
      const k = i / seam;
      out[i] = raw[i] * Math.sqrt(k) + raw[length + i] * Math.sqrt(1 - k);
    }
  }
  return buffer;
}

export function startRain() {
  const ctx = new AudioContext();
  const source = ctx.createBufferSource();
  source.buffer = rainBuffer(ctx);
  source.loop = true;
  const low = ctx.createBiquadFilter();
  low.type = "highpass";
  low.frequency.value = 160;
  const high = ctx.createBiquadFilter();
  high.type = "lowpass";
  high.frequency.value = 1700; // takes the hiss off
  high.Q.value = -3; // in dB: a rounder slope
  const gain = ctx.createGain();
  gain.gain.value = 0;
  source.connect(low).connect(high).connect(gain).connect(ctx.destination);
  source.start();

  const onVisibility = () => void (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => {});
  document.addEventListener("visibilitychange", onVisibility);

  return {
    setLevel(level: number) {
      gain.gain.setTargetAtTime(level * VOLUME, ctx.currentTime, 0.7);
    },
    stop() {
      document.removeEventListener("visibilitychange", onVisibility);
      void ctx.close().catch(() => {});
    },
  };
}
