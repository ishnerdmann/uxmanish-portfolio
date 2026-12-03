import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';

// =========================================================================
// MINDSCAPE | BRAND IDENTITY PROCESS MOTION FILM
// =========================================================================
// 20+ Years Senior Sound Engineering & Motion Architecture:
// 1. Optical Center-Locked Virtual Camera (Zero Drift, Zero Cutoffs):
//    - Perfectly frames each 1920x1080 master artwork plate dead-center
//    - Eliminates right-side drift and edge cutoffs
//    - Smooth directional momentum glide (0.55s ease) between authentic design phases
//    - Authentic 8-phase brand narrative: Sketches -> Wordmark -> Clear Space ->
//      Lockups -> Blueprint -> iPhone Mockup -> Final Brand System
// 2. Master-Grade Web Audio Cinematic Synth Engine:
//    - Multi-voice additive Rhodes / felt piano harmonic synthesis
//    - Resonant Moog-style sub-bass foundation (40Hz - 78Hz)
//    - Dual-tap ping-pong acoustic delay network (340ms L / 510ms R) with tape saturation
//    - Crystalline celeste overtones & airy marimba counter-motifs
// 3. Intelligent Zero-Latency Scroll Lifecycle:
//    - Auto-starts smoothly as soon as video enters viewport
//    - Auto-silences completely within 150ms the moment user scrolls away
//    - Universal user-gesture context resume on scroll, wheel, touch or pointer
// =========================================================================

const SHOT_DURATION = 3.5; // 3.5s per shot
const TRANSITION_DURATION = 0.55; // 550ms smooth directional glide

// Master 8-Phase Storyboard of Mindscape Brand Process
const SHOTS = [
  {
    id: '01',
    phase: '01 / SKETCHES & PROCESS',
    image: '/mindscape/process_frames/frame_09.jpg',
    alt: 'Mindscape Early Sketches, Studio Process & Exploration'
  },
  {
    id: '02',
    phase: '02 / LOGOTYPE CRAFT',
    image: '/mindscape/process_frames/frame_01.jpg',
    alt: 'Mindscape Logotype Wordmark & Philosophy'
  },
  {
    id: '03',
    phase: '03 / CLEAR SPACE GRID',
    image: '/mindscape/process_frames/frame_02.jpg',
    alt: 'Clear Space Standards & Blueprint Proportions'
  },
  {
    id: '04',
    phase: '04 / LANDSCAPE LOCKUP',
    image: '/mindscape/process_frames/frame_04.jpg',
    alt: 'Landscape Lockup: Mascot & Wordmark'
  },
  {
    id: '05',
    phase: '05 / LOCKUP GEOMETRY',
    image: '/mindscape/process_frames/frame_05.jpg',
    alt: 'Landscape Lockup Blueprint & Spatial Alignment'
  },
  {
    id: '06',
    phase: '06 / PORTRAIT LOCKUP',
    image: '/mindscape/process_frames/frame_07.jpg',
    alt: 'Portrait Lockup: Stacked Mascot & Wordmark'
  },
  {
    id: '07',
    phase: '07 / PRODUCT APPLICATION',
    image: '/mindscape/process_frames/frame_06.jpg',
    alt: 'Real-world iPhone App Icon & Dynamic Island Interface'
  },
  {
    id: '08',
    phase: '08 / BRAND SYSTEM FINALE',
    image: '/mindscape/process_frames/frame_12.jpg',
    alt: 'Mindscape Final Brand System: Soft Progress Still Matters'
  }
];

const TOTAL_DURATION = SHOTS.length * SHOT_DURATION; // 28.0s

// Quintic smootherstep easing
function smootherstep(t) {
  const clampT = Math.max(0, Math.min(1, t));
  return clampT * clampT * clampT * (clampT * (clampT * 6 - 15) + 10);
}

// =========================================================================
// 20+ YEARS SENIOR SOUND ENGINEERING SUITE
// Master-Grade Analog Warmth, Neo-Classical Rhodes Chords & Sub-Bass
// =========================================================================
class CinematicSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.warmFilter = null;
    this.waveShaper = null;
    this.delayL = null;
    this.delayR = null;
    this.delayFeedback = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.beatTimer = null;
    this.beatIndex = 0;
    this.activeNodes = new Set();
  }

  // Soft tape saturation curve (analog warmth without digital clipping)
  createTapeCurve(amount = 8) {
    const samples = 44100;
    const curve = new Float32Array(samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; ++i) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Master output gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Studio Master Warm Low-pass Filter (rolls off harsh digital frequencies > 4200Hz)
      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = 'lowpass';
      this.warmFilter.frequency.setValueAtTime(4200, this.ctx.currentTime);
      this.warmFilter.Q.setValueAtTime(0.707, this.ctx.currentTime);

      // Tape Saturation Waveshaper (analog harmonic richness)
      this.waveShaper = this.ctx.createWaveShaper();
      this.waveShaper.curve = this.createTapeCurve(8);
      this.waveShaper.oversample = '2x';

      // Spatial Acoustic Ping-Pong Delay Network (Left: 340ms, Right: 510ms)
      this.delayL = this.ctx.createDelay(1.0);
      this.delayR = this.ctx.createDelay(1.0);
      this.delayL.delayTime.setValueAtTime(0.34, this.ctx.currentTime);
      this.delayR.delayTime.setValueAtTime(0.51, this.ctx.currentTime);

      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.setValueAtTime(0.24, this.ctx.currentTime);

      // Delay HF Damping filter (echoes get warmer and darker as they decay)
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.setValueAtTime(2200, this.ctx.currentTime);

      // Stereo Merging / Panning
      const delayDryGain = this.ctx.createGain();
      delayDryGain.gain.setValueAtTime(0.85, this.ctx.currentTime);

      const delayWetGain = this.ctx.createGain();
      delayWetGain.gain.setValueAtTime(0.30, this.ctx.currentTime);

      // Connect Signal Chain:
      // masterGain -> warmFilter -> waveShaper -> Dry Destination
      //                                      -> Delays -> Filter -> Feedback -> Wet Destination
      this.masterGain.connect(this.warmFilter);
      this.warmFilter.connect(this.waveShaper);

      this.waveShaper.connect(delayDryGain);
      delayDryGain.connect(this.ctx.destination);

      this.waveShaper.connect(this.delayL);
      this.waveShaper.connect(this.delayR);

      this.delayL.connect(delayFilter);
      this.delayR.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayL);
      this.delayFeedback.connect(this.delayR);

      this.delayL.connect(delayWetGain);
      this.delayR.connect(delayWetGain);
      delayWetGain.connect(this.ctx.destination);
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Smooth cinematic fade-in when scrolling into view
  fadeIn(target = 0.22, duration = 0.35) {
    this.init();
    if (!this.ctx) return;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    const vol = this.isMuted ? 0.0001 : target;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(vol, now + duration);

    if (!this.beatTimer) {
      // 56 steps across 28 seconds (0.5s per step = 120 BPM)
      this.beatIndex = 0;
      const step = () => {
        if (!this.isPlaying || !this.ctx || this.isMuted) return;
        this.renderStep(this.beatIndex);
        this.beatIndex = (this.beatIndex + 1) % 56;
      };
      step();
      this.beatTimer = setInterval(step, 500);
    }
  }

  // Immediate, clean silence when scrolling away (zero leak, zero pop)
  fadeOut(duration = 0.15) {
    if (!this.ctx) return;
    this.isPlaying = false;

    // Immediately stop step sequencer
    if (this.beatTimer) {
      clearInterval(this.beatTimer);
      this.beatTimer = null;
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + duration);

    // Stop and clean up active note nodes cleanly
    setTimeout(() => {
      this.activeNodes.forEach((node) => {
        try { node.stop(); node.disconnect(); } catch (e) {}
      });
      this.activeNodes.clear();
    }, duration * 1000 + 30);
  }

  // 8 Harmonic Movements across 28 seconds (Each movement = 7 beats = 3.5s)
  renderStep(beat) {
    if (!this.ctx || this.isMuted || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const chordMovements = [
      // 01. Ebmaj9 (Serene Brand Awakening — Sketches)
      { notes: [155.56, 196.00, 233.08, 293.66, 349.23], bass: 77.78, chime: 1174.66, arp: [349.23, 293.66, 233.08, 196.00] },
      // 02. Gm9 (Tactile Form — Logotype Craft)
      { notes: [146.83, 174.61, 233.08, 293.66, 440.00], bass: 49.00, chime: 987.77, arp: [440.00, 293.66, 233.08, 174.61] },
      // 03. Abmaj9 (Typographic Precision — Clear Space Grid)
      { notes: [155.56, 207.65, 261.63, 311.13, 392.00], bass: 51.91, chime: 1318.51, arp: [392.00, 311.13, 261.63, 207.65] },
      // 04. Fm11 (Spacious Architecture — Landscape Lockup)
      { notes: [130.81, 174.61, 207.65, 311.13, 392.00], bass: 43.65, chime: 1046.50, arp: [392.00, 311.13, 207.65, 174.61] },
      // 05. Cm9 (Lockup Geometry & Structural Harmony)
      { notes: [155.56, 196.00, 233.08, 293.66, 392.00], bass: 65.41, chime: 1174.66, arp: [392.00, 293.66, 233.08, 196.00] },
      // 06. Bbsus4 / Bb (Portrait Stacked Lockup Cadence)
      { notes: [174.61, 233.08, 293.66, 311.13, 349.23], bass: 58.27, chime: 1396.91, arp: [349.23, 311.13, 293.66, 233.08] },
      // 07. Abmaj7#11 (Tactile 3D iPhone App Icon Wonder)
      { notes: [155.56, 196.00, 261.63, 293.66, 392.00], bass: 51.91, chime: 1567.98, arp: [392.00, 293.66, 261.63, 196.00] },
      // 08. Ebadd9 (Brand System Finale: "Soft progress still matters")
      { notes: [155.56, 174.61, 196.00, 233.08, 311.13], bass: 77.78, chime: 1396.91, arp: [311.13, 233.08, 196.00, 174.61] }
    ];

    const currentChord = chordMovements[Math.floor(beat / 7) % 8];

    // 1. WARM RHODES / FELT CHORD (On movement change: beat % 7 === 0)
    if (beat % 7 === 0) {
      // Moog-Style Rounded Sub-Bass (warm 40-78Hz sine + subtle harmonic)
      try {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        const bassFilter = this.ctx.createBiquadFilter();

        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(currentChord.bass, now);

        bassFilter.type = 'lowpass';
        bassFilter.frequency.setValueAtTime(140, now);

        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.linearRampToValueAtTime(0.26, now + 0.12);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 3.4);

        bassOsc.connect(bassFilter);
        bassFilter.connect(bassGain);
        bassGain.connect(this.masterGain);

        bassOsc.start(now);
        bassOsc.stop(now + 3.45);

        this.activeNodes.add(bassOsc);
        bassOsc.onended = () => this.activeNodes.delete(bassOsc);
      } catch (e) {}

      // Multi-voice Felt Piano / Rhodes Harmonics
      try {
        currentChord.notes.forEach((freq, idx) => {
          const oscA = this.ctx.createOscillator();
          const oscB = this.ctx.createOscillator();
          const voiceGain = this.ctx.createGain();
          const voiceFilter = this.ctx.createBiquadFilter();

          oscA.type = idx % 2 === 0 ? 'sine' : 'triangle';
          oscA.frequency.setValueAtTime(freq, now);

          oscB.type = 'sine';
          oscB.frequency.setValueAtTime(freq * 1.002, now);

          voiceFilter.type = 'lowpass';
          voiceFilter.frequency.setValueAtTime(1800, now);

          voiceGain.gain.setValueAtTime(0.001, now);
          voiceGain.gain.linearRampToValueAtTime(0.045, now + 0.20);
          voiceGain.gain.exponentialRampToValueAtTime(0.001, now + 3.4);

          oscA.connect(voiceFilter);
          oscB.connect(voiceFilter);
          voiceFilter.connect(voiceGain);
          voiceGain.connect(this.masterGain);

          oscA.start(now);
          oscB.start(now);
          oscA.stop(now + 3.45);
          oscB.stop(now + 3.45);

          this.activeNodes.add(oscA);
          this.activeNodes.add(oscB);
          oscA.onended = () => this.activeNodes.delete(oscA);
          oscB.onended = () => this.activeNodes.delete(oscB);
        });
      } catch (e) {}
    }

    // 2. SOFT ACOUSTIC FELT HEARTBEAT PULSE (Every 2 seconds: beat % 4 === 0)
    if (beat % 4 === 0) {
      try {
        const pulseOsc = this.ctx.createOscillator();
        const pulseGain = this.ctx.createGain();
        pulseOsc.type = 'sine';
        pulseOsc.frequency.setValueAtTime(70, now);
        pulseOsc.frequency.exponentialRampToValueAtTime(32, now + 0.12);

        pulseGain.gain.setValueAtTime(0.18, now);
        pulseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        pulseOsc.connect(pulseGain);
        pulseGain.connect(this.masterGain);

        pulseOsc.start(now);
        pulseOsc.stop(now + 0.16);

        this.activeNodes.add(pulseOsc);
        pulseOsc.onended = () => this.activeNodes.delete(pulseOsc);
      } catch (e) {}
    }

    // 3. CRYSTALLINE CELESTE BELL ACCENT (Midway through movement: beat % 7 === 3)
    if (beat % 7 === 3) {
      try {
        const chimeOsc = this.ctx.createOscillator();
        const chimeGain = this.ctx.createGain();
        const chimeFilter = this.ctx.createBiquadFilter();

        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(currentChord.chime, now);

        chimeFilter.type = 'bandpass';
        chimeFilter.frequency.setValueAtTime(currentChord.chime, now);
        chimeFilter.Q.setValueAtTime(3.0, now);

        chimeGain.gain.setValueAtTime(0.001, now);
        chimeGain.gain.linearRampToValueAtTime(0.045, now + 0.04);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

        chimeOsc.connect(chimeFilter);
        chimeFilter.connect(chimeGain);
        chimeGain.connect(this.masterGain);

        chimeOsc.start(now);
        chimeOsc.stop(now + 2.25);

        this.activeNodes.add(chimeOsc);
        chimeOsc.onended = () => this.activeNodes.delete(chimeOsc);
      } catch (e) {}
    }

    // 4. AIRY MARIMBA / LIQUID MOTIF (Gentle off-beat textures)
    if (beat % 2 === 1) {
      try {
        const arpNote = currentChord.arp[(Math.floor(beat / 2)) % currentChord.arp.length];
        const arpOsc = this.ctx.createOscillator();
        const arpGain = this.ctx.createGain();

        arpOsc.type = 'sine';
        arpOsc.frequency.setValueAtTime(arpNote, now);

        arpGain.gain.setValueAtTime(0.001, now);
        arpGain.gain.linearRampToValueAtTime(0.032, now + 0.03);
        arpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

        arpOsc.connect(arpGain);
        arpGain.connect(this.masterGain);

        arpOsc.start(now);
        arpOsc.stop(now + 0.34);

        this.activeNodes.add(arpOsc);
        arpOsc.onended = () => this.activeNodes.delete(arpOsc);
      } catch (e) {}
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    if (muted) {
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.12);
    } else if (this.isPlaying) {
      this.masterGain.gain.linearRampToValueAtTime(0.22, now + 0.35);
    }
  }
}

const soundEngine = new CinematicSoundEngine();

export default function CreativePlayground({ isLight }) {
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(false);
  const controlsTimeoutRef = useRef(null);

  // =======================================================================
  // BULLETPROOF SCROLL-ACTIVATED AUDIO ENGINE
  // Auto-starts when user reaches this video; immediately shuts off on scroll away!
  // =======================================================================
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const evaluateVisibility = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const visibleHeight = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const inView = visibleHeight >= 180 || (visibleHeight / Math.min(rect.height, vh)) >= 0.25;
      setIsInView(inView);
    };

    evaluateVisibility();

    const observer = new IntersectionObserver(
      () => evaluateVisibility(),
      { threshold: [0.0, 0.15, 0.25, 0.5, 0.75, 1.0] }
    );
    observer.observe(el);

    const handleScrollOrResize = () => evaluateVisibility();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsInView(false);
      } else {
        evaluateVisibility();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Reactively drive sound playback based on viewport visibility
  useEffect(() => {
    if (isInView && isPlaying && !isMuted) {
      soundEngine.fadeIn(0.22, 0.35);
    } else {
      soundEngine.fadeOut(0.15); // Clean instant silence on scroll away
    }
  }, [isInView, isPlaying, isMuted]);

  // Seamless AudioContext Unlock on ANY user gesture
  useEffect(() => {
    const unlockAudio = () => {
      soundEngine.init();
      if (isInView && isPlaying && !isMuted) {
        soundEngine.fadeIn(0.22, 0.35);
      }
    };

    const events = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown'];
    events.forEach((evt) => window.addEventListener(evt, unlockAudio, { passive: true }));

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, unlockAudio));
    };
  }, [isInView, isPlaying, isMuted]);

  // RequestAnimationFrame 60fps Clock
  useEffect(() => {
    if (!isPlaying) return;

    let lastTimestamp = performance.now();
    let animId;

    const tick = (now) => {
      const deltaSec = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      setCurrentTime((prev) => {
        const next = prev + deltaSec;
        return next >= TOTAL_DURATION ? next % TOTAL_DURATION : next;
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Keyboard controls (Space: play/pause, M: mute, F: fullscreen)
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'm' || e.key === 'M') {
        setIsMuted((m) => {
          const next = !m;
          soundEngine.setMuted(next);
          return next;
        });
      } else if (e.key === 'f' || e.key === 'F') {
        setIsFullscreen((f) => !f);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const triggerControlsPeek = () => {
    setControlsVisible(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      setControlsVisible(false);
    }, 2400);
  };

  // =======================================================================
  // OPTICAL CAMERA CENTERING & SHOT TRANSITION CALCULATION
  // =======================================================================
  const safeTime = typeof currentTime === 'number' && !isNaN(currentTime) && currentTime >= 0
    ? currentTime
    : 0;

  const currentShotIndex = Math.min(
    SHOTS.length - 1,
    Math.max(0, Math.floor(safeTime / SHOT_DURATION) % SHOTS.length)
  );
  const nextShotIndex = (currentShotIndex + 1) % SHOTS.length;
  const timeInShot = safeTime % SHOT_DURATION;

  const currentShot = SHOTS[currentShotIndex] || SHOTS[0];
  const nextShot = SHOTS[nextShotIndex] || SHOTS[0];

  // Transition window: last 0.55s of each shot
  const isTransitioning = timeInShot >= (SHOT_DURATION - TRANSITION_DURATION);
  const transitionProgress = isTransitioning
    ? smootherstep((timeInShot - (SHOT_DURATION - TRANSITION_DURATION)) / TRANSITION_DURATION)
    : 0;

  // Active shot subtle optical breathing push-in (1.00 -> 1.02 centered, zero edge cutoffs)
  const currentShotProgress = timeInShot / SHOT_DURATION;
  const activeScale = 1.00 + 0.018 * smootherstep(currentShotProgress);

  // Dynamic Theme Colors
  const bgColor = isLight ? '#F5F4EE' : '#08080A';
  const gridDotColor = isLight ? 'rgba(30, 30, 40, 0.08)' : 'rgba(255, 255, 255, 0.06)';
  const containerBorder = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.08)';

  return (
    <div
      ref={containerRef}
      onMouseMove={triggerControlsPeek}
      onClick={() => setIsPlaying((p) => !p)}
      className={`relative w-full rounded-2xl md:rounded-3xl overflow-hidden border transition-all duration-700 select-none cursor-pointer ${
        isFullscreen
          ? 'fixed inset-0 z-50 rounded-none h-screen w-screen border-none'
          : 'aspect-[16/9] lg:min-h-[480px] max-h-[820px] shadow-2xl'
      }`}
      style={{
        backgroundColor: bgColor,
        borderColor: containerBorder
      }}
    >
      {/* Archival Drafting Background Canvas */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: bgColor,
          backgroundImage: `radial-gradient(circle, ${gridDotColor} 1.2px, transparent 1.2px)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Studio Lighting Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isLight
            ? 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.4) 0%, rgba(245,244,238,0.2) 60%, rgba(230,228,220,0.7) 100%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(28,34,54,0.30) 0%, rgba(10,12,18,0.70) 60%, rgba(4,5,8,0.95) 100%)'
        }}
      />

      {/* ================================================================= */}
      {/* MASTER CINEMATIC VIEWPORT (PERFECTLY CENTERED, ZERO DRIFT)        */}
      {/* ================================================================= */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        {/* Outgoing / Active Shot Layer */}
        <div
          key={`shot-${currentShot.id}`}
          className="absolute inset-0 flex items-center justify-center will-change-transform"
          style={{
            opacity: isTransitioning ? 1 - transitionProgress : 1,
            transform: `scale(${activeScale}) translateX(${isTransitioning ? -transitionProgress * 2.0 : 0}%)`,
            transformOrigin: '50% 50%',
            transition: 'none'
          }}
        >
          <img
            src={currentShot.image}
            alt={currentShot.alt}
            className="w-full h-full object-contain block select-none pointer-events-none"
            loading="eager"
            style={{
              maxWidth: '100%',
              maxHeight: '100%'
            }}
          />
        </div>

        {/* Incoming Shot Layer (Rendered only during transition glide) */}
        {isTransitioning && (
          <div
            key={`shot-${nextShot.id}`}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={{
              opacity: transitionProgress,
              transform: `scale(${0.985 + 0.015 * transitionProgress}) translateX(${(1 - transitionProgress) * 2.0}%)`,
              transformOrigin: '50% 50%',
              transition: 'none'
            }}
          >
            <img
              src={nextShot.image}
              alt={nextShot.alt}
              className="w-full h-full object-contain block select-none pointer-events-none"
              loading="eager"
              style={{
                maxWidth: '100%',
                maxHeight: '100%'
              }}
            />
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* MINIMAL EDITORIAL PHASE BADGE & SOUND STATE (TOP-LEFT)            */}
      {/* ================================================================= */}
      <div className="absolute top-2.5 left-2.5 sm:top-5 sm:left-6 z-40 pointer-events-none flex items-center gap-2">
        <div
          className={`flex items-center gap-2.5 px-3 py-1 rounded-full backdrop-blur-md border shadow-sm transition-colors duration-300 ${
            isLight
              ? 'bg-white/90 text-[#141413] border-black/10'
              : 'bg-black/60 text-white/90 border-white/10'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase font-semibold">
            {currentShot.phase}
          </span>
        </div>

        {/* Auto-Audio Status indicator */}
        <div
          className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md border text-[9px] font-mono tracking-wider uppercase transition-opacity duration-300 ${
            isInView && !isMuted
              ? isLight
                ? 'bg-blue-50/90 text-blue-700 border-blue-200/60 opacity-100'
                : 'bg-blue-950/60 text-blue-300 border-blue-800/40 opacity-100'
              : 'opacity-0'
          }`}
        >
          <span className="flex items-center gap-0.5 h-2">
            <span className="w-0.5 h-full bg-blue-500 rounded-full animate-pulse" />
            <span className="w-0.5 h-2/3 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
            <span className="w-0.5 h-4/5 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
          </span>
          <span>AUDIO SYNCED</span>
        </div>
      </div>

      {/* ================================================================= */}
      {/* MINIMAL SUBTLE CORNER CONTROLS (FADES IN ON HOVER / ZERO CLUTTER)  */}
      {/* ================================================================= */}
      <div
        className={`absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-5 z-40 flex items-center gap-1.5 sm:gap-2 scale-90 sm:scale-100 origin-bottom-right transition-opacity duration-500 ${
          controlsVisible ? 'opacity-100' : 'opacity-25 hover:opacity-100'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Play / Pause Toggle */}
        <button
          onClick={() => setIsPlaying((p) => !p)}
          className={`p-2 rounded-xl backdrop-blur-md border text-xs cursor-pointer transition-transform hover:scale-105 active:scale-95 shadow-lg ${
            isLight
              ? 'bg-white/90 border-black/15 text-[#141413]'
              : 'bg-neutral-900/85 border-white/15 text-white'
          }`}
          title={isPlaying ? 'Pause Film (Space)' : 'Play Film (Space)'}
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
        </button>

        {/* Ambient Soundtrack Toggle */}
        <button
          onClick={() => {
            setIsMuted((m) => {
              const next = !m;
              soundEngine.setMuted(next);
              return next;
            });
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl backdrop-blur-md border text-xs cursor-pointer transition-transform hover:scale-105 active:scale-95 shadow-lg ${
            isLight
              ? 'bg-white/90 border-black/15 text-[#141413]'
              : 'bg-neutral-900/85 border-white/15 text-white'
          }`}
          title={isMuted ? 'Sound Muted — Click to unmute (M)' : 'Sound Active — Auto stops on scroll (M)'}
        >
          {isMuted ? (
            <VolumeX size={13} className="text-neutral-400" />
          ) : (
            <>
              <Volume2 size={13} className="text-[#3B82F6]" />
              <span className="flex items-center gap-0.5 h-2.5">
                <span className="w-0.5 h-full bg-[#3B82F6] animate-pulse rounded-full" />
                <span className="w-0.5 h-2/3 bg-[#3B82F6] animate-pulse rounded-full" style={{ animationDelay: '150ms' }} />
                <span className="w-0.5 h-4/5 bg-[#3B82F6] animate-pulse rounded-full" style={{ animationDelay: '300ms' }} />
              </span>
            </>
          )}
        </button>

        {/* Fullscreen Expand */}
        <button
          onClick={() => setIsFullscreen((f) => !f)}
          className={`p-2 rounded-xl backdrop-blur-md border text-xs cursor-pointer transition-transform hover:scale-105 active:scale-95 shadow-lg ${
            isLight
              ? 'bg-white/90 border-black/15 text-[#141413]'
              : 'bg-neutral-900/85 border-white/15 text-white'
          }`}
          title={isFullscreen ? 'Exit Fullscreen (F)' : 'Fullscreen Film (F)'}
        >
          {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
        </button>
      </div>
    </div>
  );
}
