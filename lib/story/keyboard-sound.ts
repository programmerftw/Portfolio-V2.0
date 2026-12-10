// Short switch clicks and a damped case resonance, generated locally on the first tap.
// Audio stays silent until a visitor deliberately presses the keyboard.
export function createKeyboardSound() {
  let context: AudioContext | null = null;
  let output: GainNode | null = null;
  let clicks: AudioBuffer[] = [];
  const sources = new Set<AudioBufferSourceNode>();
  let last = -1;
  let disposed = false;

  const prepare = () => {
    if (context) return context;
    const Audio =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Audio) return null;
    const audio = new Audio();
    context = audio;
    output = audio.createGain();
    output.gain.value = 0.45;
    output.connect(audio.destination);
    clicks = [0.94, 1, 1.07].map((pitch, variant) => {
      const buffer = audio.createBuffer(
        1, Math.ceil(audio.sampleRate * 0.12), audio.sampleRate,
      );
      const samples = buffer.getChannelData(0);
      let seed = 41 + variant;
      let previous = 0;
      for (let i = 0; i < samples.length; i++) {
        const t = i / audio.sampleRate;
        seed = (seed * 16807) % 2147483647;
        const noise = (seed / 2147483647) * 2 - 1;
        const attack = Math.min(1, t / 0.0006);
        const thock =
          Math.sin(t * Math.PI * 2 * 185 * pitch) * Math.exp(-t * 65) * 0.38 +
          Math.sin(t * Math.PI * 2 * 520 * pitch) * Math.exp(-t * 95) * 0.16;
        const click =
          (noise - previous * 0.6) * Math.exp(-t * 240) * 0.3 +
          Math.sin(t * Math.PI * 2 * 2100 * pitch) * Math.exp(-t * 320) * 0.12;
        const release = t - 0.055;
        const up =
          release > 0
            ? (noise * 0.12 + Math.sin(release * Math.PI * 2 * 720 * pitch) * 0.08) *
              Math.exp(-release * 190) * Math.min(1, release / 0.0005)
            : 0;
        samples[i] = (thock + click) * attack + up;
        previous = noise;
      }
      return buffer;
    });
    return audio;
  };

  const press = () => {
    if (disposed) return;
    try {
      const audio = prepare();
      if (!audio) return;
      const play = () => {
        if (disposed || audio.state !== "running" || !output) return;
        const index = (last + 1 + Math.floor(Math.random() * 2)) % clicks.length;
        last = index;
        const source = audio.createBufferSource();
        source.buffer = clicks[index];
        source.playbackRate.value = 0.98 + Math.random() * 0.04;
        source.connect(output);
        sources.add(source);
        source.onended = () => {
          source.disconnect();
          sources.delete(source);
        };
        source.start();
      };
      if (audio.state === "running") play();
      else {
        // Resume inside the click gesture for mobile Safari and autoplay policies.
        const requested = performance.now();
        void audio.resume().then(() => {
          if (performance.now() - requested < 250) play();
        }).catch(() => {});
      }
    } catch {
      // A browser without usable audio still gets the key press interaction.
    }
  };

  const dispose = () => {
    disposed = true;
    sources.forEach((source) => {
      source.onended = null;
      source.stop();
      source.disconnect();
    });
    sources.clear();
    output?.disconnect();
    if (context) void context.close().catch(() => {});
    context = null;
    output = null;
    clicks = [];
  };

  return { press, dispose };
}
