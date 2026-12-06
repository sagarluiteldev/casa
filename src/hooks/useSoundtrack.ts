import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Generates a calm alpine-inspired ambient soundscape using the Web Audio API
 * (zero external audio files required, instant play/mute toggle in the header).
 */
export function useSoundtrack() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const stopAudio = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.0001, now, 0.25);
      window.setTimeout(() => {
        oscNodesRef.current.forEach((o) => {
          try {
            o.stop();
          } catch {
            // already stopped
          }
        });
        oscNodesRef.current = [];
        if (ctx.state !== 'closed') {
          ctx.suspend().catch(() => {});
        }
      }, 650);
    }
    setIsPlaying(false);
  }, []);

  const startAudio = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);
    masterGainRef.current = master;

    // Warm Dmaj9 drone chord (D2, A2, F#3, E4)
    const freqs = [73.42, 110.0, 185.0, 329.63];
    const oscs: OscillatorNode[] = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime);
      gain.gain.setValueAtTime(idx < 2 ? 0.22 : 0.08, ctx.currentTime);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      return osc;
    });
    oscNodesRef.current = oscs;

    // Soft generative chime notes
    const scale = [293.66, 329.63, 369.99, 440.0, 554.37, 587.33];
    const playChime = () => {
      if (!ctxRef.current || !masterGainRef.current) return;
      const now = ctx.currentTime;
      const note = scale[Math.floor(Math.random() * scale.length)];
      const chime = ctx.createOscillator();
      const env = ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(note, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.06, now + 0.15);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
      chime.connect(env);
      env.connect(filter);
      chime.start(now);
      chime.stop(now + 3.5);
    };

    playChime();
    intervalRef.current = window.setInterval(playChime, 3600);
    setIsPlaying(true);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) stopAudio();
    else startAudio();
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { isPlaying, toggle };
}
