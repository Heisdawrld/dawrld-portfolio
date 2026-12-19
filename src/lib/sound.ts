let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function tone(
  freq: number,
  dur = 0.08,
  type: OscillatorType = "sine",
  gain = 0.035,
) {
  const c = audio();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(freq * 1.02, c.currentTime + dur);
  g.gain.setValueAtTime(gain, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start();
  o.stop(c.currentTime + dur + 0.02);
}

export type SoundKind = "hover" | "click" | "open" | "close" | "flip" | "egg";

export function playTone(kind: SoundKind) {
  switch (kind) {
    case "hover":
      tone(880, 0.045, "sine", 0.015);
      break;
    case "click":
      tone(420, 0.07, "triangle", 0.03);
      break;
    case "open":
      tone(330, 0.1, "sine", 0.03);
      setTimeout(() => tone(660, 0.12, "sine", 0.025), 60);
      break;
    case "close":
      tone(300, 0.08, "sine", 0.025);
      break;
    case "flip":
      tone(180, 0.3, "sawtooth", 0.03);
      setTimeout(() => tone(90, 0.4, "sawtooth", 0.025), 120);
      break;
    case "egg":
      tone(520, 0.08, "square", 0.02);
      setTimeout(() => tone(780, 0.08, "square", 0.02), 80);
      setTimeout(() => tone(1040, 0.14, "square", 0.02), 160);
      break;
  }
}
