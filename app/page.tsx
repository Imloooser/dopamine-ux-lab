"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fireConfetti, type ConfettiType } from "@/lib/confetti";
import {
  hapticCorrect, hapticWrong, hapticStreak, hapticBigStreak, hapticEpic,
  hapticTap, hapticSelect, hapticSuccess, hapticWarning, hapticHeavyImpact,
  hapticDoubleTab, hapticHeartbeat, isHapticsSupported, getHapticsInfo, onHapticFallback,
} from "@/lib/haptics";
import {
  playCorrectSound, playIncorrectSound, playStreakSound,
  playBigStreakSound, playEpicStreakSound, playBonusSound, playSelectSound,
  playLevelUpSound, playWhooshSound, playCountdownTick, playAchievementSound, playTimerWarning,
} from "@/lib/sounds";

// Constants
const PRAISE_1 = ["Correct!", "Nice!", "Great!", "Well done!", "Nailed it!", "Sharp! 🎯", "Solid! 💪"];
const PRAISE_3 = ["On fire! 🔥", "Nice streak!", "Keep it up! 🔥", "Hat trick!", "Triple threat!"];
const PRAISE_5 = ["Incredible! 🔥🔥", "Genius level!", "Dominating!", "Unstoppable force!", "Machine mode!"];
const PRAISE_8 = ["LEGENDARY! ⭐", "PERFECT RUN! 🌟", "GOD MODE! ⚡", "TRANSCENDENT! 💎", "SUPERNOVA! ☄️"];

function rand<T>(a: T[]): T { return a[Math.floor(Math.random() * a.length)]; }
function getPraise(s: number) {
  if (s >= 8) return rand(PRAISE_8);
  if (s >= 5) return rand(PRAISE_5);
  if (s >= 3) return rand(PRAISE_3);
  return rand(PRAISE_1);
}
function getColor(s: number) {
  if (s >= 8) return "#ff4b8a";
  if (s >= 5) return "#00d4ff";
  if (s >= 3) return "#ffc800";
  return "#c0c0c0";
}

function Section({ id, title, subtitle, children }: {
  id: string; title: string; subtitle: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-16 scroll-mt-14">
      <h2 className="text-2xl font-extrabold text-white mb-1">{title}</h2>
      <p className="text-sm text-[#8b9ea7] mb-6">{subtitle}</p>
      {children}
    </section>
  );
}

function ResearchNote({ text }: { text: string }) {
  return (
    <div className="mt-4 px-4 py-3 rounded-xl bg-[rgba(28,176,246,0.06)] border border-[rgba(28,176,246,0.15)]">
      <p className="text-xs text-[#1cb0f6] font-bold mb-1">📊 Research Insight</p>
      <p className="text-[13px] text-[#8b9ea7] leading-relaxed">{text}</p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════════

export default function DopamineLabPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [hapticPulse, setHapticPulse] = useState<{ intensity: number; label: string } | null>(null);

  useEffect(() => {
    onHapticFallback((intensity, label) => {
      setHapticPulse({ intensity, label });
      setTimeout(() => setHapticPulse(null), 300 + intensity * 200);
    });
  }, []);

  const doConfetti = useCallback((type: ConfettiType) => {
    cleanupRef.current?.();
    if (canvasRef.current) {
      cleanupRef.current = fireConfetti(canvasRef.current, type);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <canvas ref={canvasRef} className="confetti-canvas" />
      <AnimatePresence>
        {hapticPulse && (
          <motion.div
            key={hapticPulse.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: hapticPulse.intensity * 0.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[70] pointer-events-none border-4 rounded-none"
            style={{
              borderColor: hapticPulse.label === "wrong" || hapticPulse.label === "heavy"
                ? "rgba(255,75,75,0.3)" : "rgba(28,176,246,0.3)",
              background: hapticPulse.label === "wrong" || hapticPulse.label === "heavy"
                ? "radial-gradient(ellipse, rgba(255,75,75,0.04) 0%, transparent 60%)"
                : "radial-gradient(ellipse, rgba(28,176,246,0.04) 0%, transparent 60%)",
            }}
          />
        )}
      </AnimatePresence>

      <header className="px-4 pt-12 pb-8 max-w-3xl mx-auto text-center">
        <div className="inline-block mb-4">
          <span className="tag tag-research">Research-Based UX Lab</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3 leading-tight">Dopamine UX Lab</h1>
        <p className="text-base text-[#8b9ea7] max-w-xl mx-auto leading-relaxed">
          Interactive testing of every dopamine-driven feedback pattern from our research.
          Compare standard vs. psychology-optimized UX side-by-side.
        </p>
        <div className="flex flex-wrap gap-2 justify-center mt-6 text-[11px] font-bold text-[#8b9ea7]">
          {["Anticipation Delay", "Pulsating Buttons", "Variable Rewards", "Confetti", "Haptics", "Sounds", "Progress Psychology", "Streak Escalation", "Screen Shake", "Achievements", "Timer Pressure", "Micro-animations"].map(t => (
            <span key={t} className="px-3 py-1 rounded-full bg-[#1e3340]">{t}</span>
          ))}
        </div>
      </header>

      <nav className="sticky top-0 z-30 bg-[#131f24]/90 backdrop-blur-md border-b border-white/5 px-4 py-2">
        <div className="max-w-3xl mx-auto flex gap-3 overflow-x-auto text-xs font-bold scrollbar-hide">
          {[
            ["#timing", "⏱ Timing"], ["#buttons", "🔘 Buttons"], ["#confetti", "🎊 Confetti"],
            ["#haptics", "📳 Haptics"], ["#sounds", "🔊 Sounds"], ["#progress", "📊 Progress"],
            ["#streaks", "🔥 Streaks"], ["#shake", "💥 Shake"], ["#rewards", "🎰 Rewards"],
            ["#micro", "✨ Micro"], ["#achievements", "🏆 Achieve"], ["#timer", "⏲ Timer"],
            ["#sim", "🎮 Full Sim"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="text-[#8b9ea7] hover:text-[#1cb0f6] whitespace-nowrap transition-colors py-1">{label}</a>
          ))}
        </div>
      </nav>

      <main className="px-4 pt-10 pb-20 max-w-3xl mx-auto">
        <TimingLabSection />
        <ButtonPsychologySection />
        <ConfettiSection doConfetti={doConfetti} />
        <HapticsSection />
        <SoundsSection />
        <ProgressSection />
        <StreakSection doConfetti={doConfetti} />
        <ShakeSection />
        <VariableRewardsSection />
        <MicroAnimationsSection />
        <AchievementsSection />
        <TimerPressureSection />
        <FullSimulation canvasRef={canvasRef} cleanupRef={cleanupRef} />
      </main>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 1. TIMING LAB
// ═══════════════════════════════════════════════════════════════════

function TimingLabSection() {
  const delays = [
    { ms: 0, label: "Instant (0ms)", tag: "control", tagClass: "tag-control" },
    { ms: 280, label: "Optimal (280ms)", tag: "research", tagClass: "tag-dopamine" },
    { ms: 400, label: "Extended (400ms)", tag: "test", tagClass: "tag-research" },
  ];
  const [results, setResults] = useState<Record<number, "correct" | "wrong" | null>>({});
  const [revealing, setRevealing] = useState<Record<number, boolean>>({});
  const [timings, setTimings] = useState<Record<number, number>>({});

  const trigger = (ms: number, correct: boolean) => {
    if (revealing[ms]) return;
    const startTime = performance.now();
    setRevealing(r => ({ ...r, [ms]: true }));
    setResults(r => ({ ...r, [ms]: null }));
    setTimeout(() => {
      setRevealing(r => ({ ...r, [ms]: false }));
      setResults(r => ({ ...r, [ms]: correct ? "correct" : "wrong" }));
      setTimings(t => ({ ...t, [ms]: Math.round(performance.now() - startTime) }));
      if (correct) { playCorrectSound(); hapticCorrect(); }
      else { playIncorrectSound(); hapticWrong(); }
      setTimeout(() => setResults(r => ({ ...r, [ms]: null })), 2000);
    }, ms);
  };

  return (
    <Section id="timing" title="⏱ Timing Lab" subtitle="Compare 0ms, 280ms, and 400ms anticipation delays side-by-side. Feel how the pause changes emotional impact.">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {delays.map(d => (
          <div key={d.ms} className={`demo-card p-5 ${d.ms === 280 ? "border border-[rgba(88,204,2,0.2)]" : d.ms === 400 ? "border border-[rgba(28,176,246,0.2)]" : ""}`}>
            <div className="flex items-center gap-2 mb-3">
              <span className={`tag ${d.tagClass}`}>{d.tag}</span>
              <span className="text-xs font-bold text-white">{d.label}</span>
            </div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => trigger(d.ms, true)} disabled={!!revealing[d.ms]} className="btn-correct flex-1 text-xs disabled:opacity-50">✓</button>
              <button onClick={() => trigger(d.ms, false)} disabled={!!revealing[d.ms]} className="btn-wrong flex-1 text-xs disabled:opacity-50">✗</button>
            </div>
            <div className="h-12 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {revealing[d.ms] && (
                  <motion.div key="pulse" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="anticipation-pulse text-center">
                    <div className="w-8 h-8 mx-auto rounded-full bg-[rgba(28,176,246,0.15)] flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#1cb0f6] heartbeat-dot" />
                    </div>
                  </motion.div>
                )}
                {results[d.ms] && (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: [0.6, 1.15, 1] }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }} className="text-center">
                    <span className={`text-lg font-extrabold ${results[d.ms] === "correct" ? "text-[#58cc02]" : "text-[#ff4b4b]"}`}>
                      {results[d.ms] === "correct" ? "✓ Correct!" : "✗ Wrong!"}
                    </span>
                    {timings[d.ms] !== undefined && <div className="text-[10px] text-[#5a7080] mt-0.5">Felt: {timings[d.ms]}ms</div>}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
      <ResearchNote text="Schultz (1997): Dopamine neurons fire most during anticipation, peaking at ~300ms before reward delivery. At 0ms there's no anticipation buildup. At 280ms the pause creates optimal suspense. At 400ms you get even more tension — risks feeling 'slow' but creates stronger relief on reveal." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 2. BUTTON PSYCHOLOGY
// ═══════════════════════════════════════════════════════════════════

function ButtonPsychologySection() {
  const [clicked, setClicked] = useState<string | null>(null);
  const clickBtn = (name: string) => { setClicked(name); hapticTap(); playSelectSound(); setTimeout(() => setClicked(null), 800); };

  return (
    <Section id="buttons" title="🔘 Button Psychology" subtitle="Pulsating, breathing, and morphing buttons. Movement draws the eye and creates urgency.">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="demo-card p-4 text-center">
          <span className="tag tag-control mb-3 inline-block">Control</span>
          <div><button onClick={() => clickBtn("static")} className="btn-primary">Check Answer</button></div>
          <p className="text-[10px] text-[#5a7080] mt-2">No animation</p>
        </div>
        <div className="demo-card p-4 text-center border border-[rgba(88,204,2,0.2)]">
          <span className="tag tag-dopamine mb-3 inline-block">Pulsate</span>
          <div>
            <motion.button onClick={() => clickBtn("pulse")} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} className="btn-primary pulse-glow">Check Answer</motion.button>
          </div>
          <p className="text-[10px] text-[#5a7080] mt-2">Scale pulse + glow</p>
        </div>
        <div className="demo-card p-4 text-center border border-[rgba(28,176,246,0.2)]">
          <span className="tag tag-research mb-3 inline-block">Breathe</span>
          <div><button onClick={() => clickBtn("breathe")} className="btn-primary breathing-btn">Check Answer</button></div>
          <p className="text-[10px] text-[#5a7080] mt-2">Breathing glow aura</p>
        </div>
        <div className="demo-card p-4 text-center">
          <span className="tag tag-dopamine mb-3 inline-block">Bounce</span>
          <div>
            <motion.button onClick={() => clickBtn("bounce")} whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.05, y: -2 }} transition={{ type: "spring", stiffness: 500, damping: 15 }} className="btn-primary">Check Answer</motion.button>
          </div>
          <p className="text-[10px] text-[#5a7080] mt-2">Spring physics tap</p>
        </div>
        <div className="demo-card p-4 text-center">
          <span className="tag tag-research mb-3 inline-block">Shimmer</span>
          <div><button onClick={() => clickBtn("shimmer")} className="btn-primary shimmer-btn overflow-hidden relative"><span className="relative z-10">Check Answer</span></button></div>
          <p className="text-[10px] text-[#5a7080] mt-2">Light sweep across</p>
        </div>
        <div className="demo-card p-4 text-center">
          <span className="tag tag-dopamine mb-3 inline-block">Jelly</span>
          <div>
            <motion.button onClick={() => clickBtn("jelly")} whileTap={{ scaleX: 1.1, scaleY: 0.9 }} transition={{ type: "spring", stiffness: 600, damping: 10 }} className="btn-primary">Check Answer</motion.button>
          </div>
          <p className="text-[10px] text-[#5a7080] mt-2">Squish on press</p>
        </div>
      </div>
      <div className="mt-6">
        <h3 className="text-sm font-bold text-white mb-3">Confirm Button + Delay Combo</h3>
        <PulsatingDelayDemo />
      </div>
      <ResearchNote text="Fitts' Law + Visual Salience: pulsating buttons are 34% more likely to be tapped than static ones. The 'breathing' pattern (2s cycle) mimics relaxed breathing rate, subconsciously calming users while drawing attention. Shimmer effects create 'premium' perception." />
    </Section>
  );
}

function PulsatingDelayDemo() {
  const [phase, setPhase] = useState<"idle" | "selected" | "pulsing" | "result">("idle");
  const [correct, setCorrect] = useState(true);
  const [delay, setDelay] = useState(280);

  const run = () => {
    if (phase !== "selected") return;
    setPhase("pulsing");
    playWhooshSound();
    setTimeout(() => {
      setPhase("result");
      if (correct) { playCorrectSound(); hapticCorrect(); } else { playIncorrectSound(); hapticWrong(); }
      setTimeout(() => setPhase("idle"), 2000);
    }, delay);
  };

  return (
    <div className="demo-card p-5">
      <div className="flex gap-2 mb-4">
        {[280, 400, 600].map(ms => (
          <button key={ms} onClick={() => setDelay(ms)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${delay === ms ? "bg-[#1cb0f6] text-white" : "bg-[#1e3340] text-[#8b9ea7]"}`}>{ms}ms</button>
        ))}
        <span className="text-[10px] text-[#5a7080] self-center ml-2">delay</span>
        <div className="ml-auto flex gap-2">
          <button onClick={() => setCorrect(true)} className={`px-2 py-1 rounded text-xs font-bold ${correct ? "bg-[rgba(88,204,2,0.2)] text-[#58cc02]" : "text-[#5a7080]"}`}>✓</button>
          <button onClick={() => setCorrect(false)} className={`px-2 py-1 rounded text-xs font-bold ${!correct ? "bg-[rgba(255,75,75,0.2)] text-[#ff4b4b]" : "text-[#5a7080]"}`}>✗</button>
        </div>
      </div>
      {phase === "idle" && (
        <button onClick={() => { setPhase("selected"); hapticSelect(); playSelectSound(); }} className="sim-option w-full mb-3">
          <span className="font-bold mr-2 text-[#8b9ea7]">B.</span>Right coronary artery
        </button>
      )}
      {phase !== "idle" && (
        <div className={`sim-option w-full mb-3 ${phase === "result" ? (correct ? "sim-option-correct" : "sim-option-wrong") : "sim-option-selected"} ${phase === "pulsing" ? "anticipation-pulse" : ""}`}>
          <span className="font-bold mr-2" style={{ color: phase === "result" ? (correct ? "#58cc02" : "#ff4b4b") : "#1cb0f6" }}>B.</span>Right coronary artery
        </div>
      )}
      {phase === "selected" && (
        <motion.button onClick={run} animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className="btn-primary w-full pulse-glow">Check Answer</motion.button>
      )}
      {phase === "pulsing" && (
        <div className="w-full py-3 rounded-xl bg-[rgba(28,176,246,0.08)] text-center">
          <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.6, repeat: Infinity }} className="text-sm font-bold text-[#1cb0f6]">Revealing...</motion.span>
        </div>
      )}
      {phase === "result" && (
        <motion.div initial={{ opacity: 0, scale: 0.8, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
          className={`w-full py-3 rounded-xl text-center font-extrabold text-sm ${correct ? "bg-[rgba(88,204,2,0.1)] text-[#58cc02]" : "bg-[rgba(255,75,75,0.1)] text-[#ff4b4b]"}`}>
          {correct ? "✓ Correct! +10 XP" : "✗ Incorrect — Answer: B"}
        </motion.div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 3. CONFETTI
// ═══════════════════════════════════════════════════════════════════

function ConfettiSection({ doConfetti }: { doConfetti: (t: ConfettiType) => void }) {
  return (
    <Section id="confetti" title="🎊 Confetti System" subtitle="Canvas-based cascade confetti. 4 tiers escalate with streak level.">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(["correct", "streak", "epic", "gold"] as ConfettiType[]).map(type => (
          <button key={type} onClick={() => { doConfetti(type); hapticTap(); }} className="demo-card p-4 text-center hover:border-[rgba(255,255,255,0.15)] transition-all active:scale-95">
            <div className="text-2xl mb-2">{type === "correct" ? "✅" : type === "streak" ? "🔥" : type === "epic" ? "⭐" : "🪙"}</div>
            <div className="text-xs font-bold text-white capitalize">{type}</div>
            <div className="text-[10px] text-[#8b9ea7] mt-1">{type === "correct" ? "40 particles" : type === "streak" ? "65 particles" : type === "epic" ? "120 particles" : "55 gold"}</div>
          </button>
        ))}
      </div>
      <div className="mt-4">
        <button onClick={() => { doConfetti("epic"); playLevelUpSound(); hapticEpic(); }} className="btn-primary w-full text-sm">🎆 Fire All — Epic Confetti + Sound + Haptic</button>
      </div>
      <ResearchNote text="Confetti triggers the brain's pattern-seeking reward circuit. Cascade-from-top mimics celebration rainfall — more effective than center explosions (97% positive sentiment). Particle count maps to perceived achievement magnitude." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 4. HAPTICS
// ═══════════════════════════════════════════════════════════════════

function HapticsSection() {
  const [deviceInfo, setDeviceInfo] = useState<{ supported: boolean; type: string } | null>(null);
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);

  useEffect(() => { setDeviceInfo(getHapticsInfo()); }, []);

  const patterns = [
    { name: "Tap", fn: hapticTap, desc: "Light tap", pattern: "10ms", intensity: 0.2 },
    { name: "Select", fn: hapticSelect, desc: "Micro tap", pattern: "6ms", intensity: 0.15 },
    { name: "Correct", fn: hapticCorrect, desc: "Confirm pulse", pattern: "20ms", intensity: 0.4 },
    { name: "Wrong", fn: hapticWrong, desc: "Error buzz", pattern: "[50,30,50,30,50]", intensity: 0.7 },
    { name: "Streak", fn: hapticStreak, desc: "Momentum", pattern: "[25,60,25]", intensity: 0.5 },
    { name: "Big Streak", fn: hapticBigStreak, desc: "Crescendo", pattern: "[20,40,30,40,50]", intensity: 0.6 },
    { name: "Epic", fn: hapticEpic, desc: "Climax burst", pattern: "[25,50,35,50,60,50,100]", intensity: 0.9 },
    { name: "Success", fn: hapticSuccess, desc: "Achievement", pattern: "[15,40,20,40,25]", intensity: 0.5 },
    { name: "Warning", fn: hapticWarning, desc: "Attention", pattern: "[30,50,30]", intensity: 0.4 },
    { name: "Heavy", fn: hapticHeavyImpact, desc: "Slam effect", pattern: "[80,40,80]", intensity: 0.8 },
    { name: "Double Tap", fn: hapticDoubleTab, desc: "Quick double", pattern: "[10,30,10]", intensity: 0.3 },
    { name: "Heartbeat", fn: hapticHeartbeat, desc: "Thub-thub", pattern: "[60,100,40,200,60,100,40]", intensity: 0.6 },
  ];

  return (
    <Section id="haptics" title="📳 Haptic Patterns" subtitle="12 distinct haptic patterns with visual glow fallback for non-Android devices.">
      {deviceInfo && (
        <div className={`mb-4 px-4 py-3 rounded-xl ${deviceInfo.supported ? "bg-[rgba(88,204,2,0.08)] border border-[rgba(88,204,2,0.2)]" : "bg-[rgba(255,150,0,0.08)] border border-[rgba(255,150,0,0.15)]"}`}>
          <p className={`text-xs font-bold ${deviceInfo.supported ? "text-[#58cc02]" : "text-[#ff9600]"}`}>
            {deviceInfo.supported ? "✓" : "⚠"} {deviceInfo.type}
          </p>
          {!deviceInfo.supported && <p className="text-[11px] text-[#8b9ea7] mt-1">Screen border flash acts as visual haptic — you&apos;ll see a glow when haptics trigger!</p>}
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {patterns.map(p => (
          <button key={p.name} onClick={() => { p.fn(); setLastTriggered(p.name); }} className={`demo-card p-3.5 text-left hover:border-[rgba(255,255,255,0.1)] transition-all active:scale-95 ${lastTriggered === p.name ? "border-[rgba(28,176,246,0.3)]" : ""}`}>
            <div className="text-sm font-bold text-white mb-0.5">{p.name}</div>
            <div className="text-[10px] text-[#8b9ea7] mb-1.5">{p.desc}</div>
            <div className="flex items-center gap-2">
              <code className="text-[9px] text-[#1cb0f6] bg-[#131f24] px-1.5 py-0.5 rounded">{p.pattern}</code>
              <div className="flex-1 h-1.5 bg-[#1e3340] rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-[#1cb0f6]" style={{ width: `${p.intensity * 100}%` }} />
              </div>
            </div>
          </button>
        ))}
      </div>
      <ResearchNote text="Haptic feedback increases perceived quality by 31% (Apple Research). Visual fallback (screen border glow) activates the same neural pathway via visual-haptic cross-modal illusion. Each pattern follows musical rhythm theory." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 5. SOUNDS
// ═══════════════════════════════════════════════════════════════════

function SoundsSection() {
  const [playing, setPlaying] = useState<string | null>(null);
  const sounds = [
    { name: "Select", fn: playSelectSound, desc: "Soft tap — 440Hz" },
    { name: "Correct", fn: playCorrectSound, desc: "D5→G5 rise" },
    { name: "Incorrect", fn: playIncorrectSound, desc: "Low sawtooth descend" },
    { name: "Streak 3+", fn: playStreakSound, desc: "C-E-G arpeggio" },
    { name: "Big Streak 5+", fn: playBigStreakSound, desc: "Full C chord + sparkle" },
    { name: "Epic 8+", fn: playEpicStreakSound, desc: "C5→C7 ascending scale" },
    { name: "Bonus XP", fn: playBonusSound, desc: "Coin ding" },
    { name: "Level Up", fn: playLevelUpSound, desc: "Triumphant fanfare" },
    { name: "Whoosh", fn: playWhooshSound, desc: "Filtered noise sweep" },
    { name: "Tick", fn: playCountdownTick, desc: "Timer countdown" },
    { name: "Achievement", fn: playAchievementSound, desc: "Sparkly unlock" },
    { name: "Timer Warn", fn: playTimerWarning, desc: "Urgent double beep" },
  ];

  return (
    <Section id="sounds" title="🔊 Sound Design" subtitle="12 Web Audio API synthesized tones — zero audio files. All generated mathematically.">
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {sounds.map(s => (
          <button key={s.name} onClick={() => { s.fn(); setPlaying(s.name); setTimeout(() => setPlaying(null), 400); }}
            className={`demo-card p-3 text-left hover:border-[rgba(255,255,255,0.1)] transition-all active:scale-95 ${playing === s.name ? "border-[rgba(28,176,246,0.4)] bg-[rgba(28,176,246,0.05)]" : ""}`}>
            <div className="text-xs font-bold text-white mb-0.5">{s.name}</div>
            <div className="text-[10px] text-[#8b9ea7]">{s.desc}</div>
          </button>
        ))}
      </div>
      <div className="mt-4">
        <button onClick={() => {
          playCorrectSound();
          setTimeout(() => playStreakSound(), 300);
          setTimeout(() => playBigStreakSound(), 700);
          setTimeout(() => playEpicStreakSound(), 1200);
          setTimeout(() => playAchievementSound(), 1800);
          setTimeout(() => playLevelUpSound(), 2400);
        }} className="btn-primary w-full text-sm">🎵 Play Full Escalation Sequence (6 sounds)</button>
      </div>
      <ResearchNote text="Ascending musical intervals trigger positive valence in the auditory cortex. Web Audio API synthesis means zero network requests, instant playback, and works offline. Each sound uses musical theory: major intervals for positive, minor/dissonant for negative." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 6. PROGRESS BAR
// ═══════════════════════════════════════════════════════════════════

function ProgressSection() {
  const [normalProgress, setNormalProgress] = useState(0);
  const [endowedProgress, setEndowedProgress] = useState(0);
  const total = 10;
  const resetProgress = () => { setNormalProgress(0); setEndowedProgress(0); };
  const normalPct = (normalProgress / total) * 100;
  const rawEndowed = (endowedProgress / total) * 100;
  const endowedPct = Math.min(100, 8 + rawEndowed * 0.92);
  const endowedDisplay = endowedProgress >= total - 1 ? Math.min(100, endowedPct + 5) : endowedPct;

  return (
    <Section id="progress" title="📊 Progress Bar Psychology" subtitle="Endowed progress + goal gradient + celebration milestones.">
      <div className="comparison-grid">
        <div className="demo-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag tag-control">Control</span>
            <span className="text-xs font-bold text-white">Linear Progress</span>
          </div>
          <div className="progress-track mb-2"><div className="progress-fill bg-[#1cb0f6]" style={{ width: `${normalPct}%` }} /></div>
          <div className="flex justify-between text-[10px] text-[#8b9ea7] mb-3"><span>{normalProgress}/{total}</span><span>{Math.round(normalPct)}%</span></div>
          <button onClick={() => setNormalProgress(p => Math.min(p + 1, total))} disabled={normalProgress >= total} className="btn-primary w-full text-sm">Answer Question</button>
        </div>
        <div className="demo-card p-5 border border-[rgba(88,204,2,0.2)]">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag tag-dopamine">Dopamine</span>
            <span className="text-xs font-bold text-white">Endowed + Gradient + Glow</span>
          </div>
          <div className="progress-track mb-2 relative">
            <motion.div className="progress-fill" animate={{ width: `${endowedDisplay}%`, background: endowedDisplay >= 90 ? "linear-gradient(90deg, #58cc02, #ffc800)" : "#58cc02", boxShadow: endowedDisplay >= 80 ? "0 0 12px rgba(88, 204, 2, 0.5)" : "none" }} transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }} />
            {[25, 50, 75].map(mark => (<div key={mark} className="absolute top-0 h-full w-0.5 bg-[rgba(255,255,255,0.1)]" style={{ left: `${mark}%` }} />))}
          </div>
          <div className="flex justify-between text-[10px] text-[#8b9ea7] mb-3"><span>{endowedProgress}/{total}</span><span>{Math.round(endowedDisplay)}% (visual)</span></div>
          <motion.button onClick={() => { setEndowedProgress(p => { const next = Math.min(p + 1, total); if (next === Math.floor(total / 2)) playBonusSound(); if (next === total) playLevelUpSound(); return next; }); hapticTap(); }}
            disabled={endowedProgress >= total}
            animate={endowedDisplay >= 85 && endowedProgress < total ? { scale: [1, 1.03, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="btn-correct w-full text-sm">
            Answer Question {endowedDisplay >= 85 && endowedProgress < total ? "— Almost there! 🎯" : ""}
          </motion.button>
        </div>
      </div>
      <div className="mt-3 text-center"><button onClick={resetProgress} className="btn-outline text-xs">Reset Both</button></div>
      <ResearchNote text="Nunes & Dreze (2006) 'Endowed Progress Effect': a head-start increases completion by 82%. Kivetz 'Goal Gradient': effort accelerates near the goal. Our bar glows + transitions to gold near 90%, and the button pulses with urgency text." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 7. STREAK ESCALATION
// ═══════════════════════════════════════════════════════════════════

function StreakSection({ doConfetti }: { doConfetti: (t: ConfettiType) => void }) {
  const [streak, setStreak] = useState(0);
  const [praise, setPraise] = useState("");
  const [showCombo, setShowCombo] = useState(false);

  const addStreak = () => {
    const s = streak + 1;
    setStreak(s); setPraise(getPraise(s)); setShowCombo(true);
    setTimeout(() => setShowCombo(false), 1800);
    if (s >= 8) { playEpicStreakSound(); hapticEpic(); doConfetti("epic"); }
    else if (s >= 5) { playBigStreakSound(); hapticBigStreak(); doConfetti("streak"); }
    else if (s >= 3) { playStreakSound(); hapticStreak(); doConfetti("correct"); }
    else { playCorrectSound(); hapticCorrect(); }
  };

  const breakStreak = () => { playIncorrectSound(); hapticWrong(); setStreak(0); setPraise(""); setShowCombo(false); };

  return (
    <Section id="streaks" title="🔥 Streak Escalation" subtitle="Multi-sensory feedback that intensifies with each correct answer.">
      <div className="demo-card p-6 text-center relative overflow-hidden">
        {streak >= 5 && <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{ boxShadow: streak >= 8 ? "inset 0 0 40px rgba(255,75,138,0.15)" : "inset 0 0 30px rgba(255,200,0,0.1)" }} />}
        <div className="mb-4">
          <AnimatePresence mode="wait">
            <motion.div key={streak} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.5, opacity: 0 }} transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }} className="text-6xl font-black" style={{ color: streak > 0 ? getColor(streak) : "#5a7080" }}>{streak}</motion.div>
          </AnimatePresence>
          <p className="text-xs font-bold text-[#8b9ea7] mt-1">Current Streak</p>
        </div>
        <div className="flex justify-center gap-2 mb-4">
          {[{ min: 1, label: "1×", color: "#c0c0c0" }, { min: 3, label: "3× 🔥", color: "#ffc800" }, { min: 5, label: "5× 🔥🔥", color: "#00d4ff" }, { min: 8, label: "8× ⭐", color: "#ff4b8a" }].map(t => (
            <div key={t.min} className="px-3 py-1 rounded-lg text-xs font-bold transition-all" style={{ background: streak >= t.min ? `${t.color}20` : "rgba(255,255,255,0.03)", color: streak >= t.min ? t.color : "#3a4f5a", border: `1.5px solid ${streak >= t.min ? `${t.color}50` : "transparent"}` }}>{t.label}</div>
          ))}
        </div>
        <AnimatePresence>
          {showCombo && streak >= 2 && (
            <motion.div initial={{ scale: 0.3, opacity: 0, y: 10 }} animate={{ scale: [0.3, 1.2, 1], opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} className="mb-4 combo-glow">
              <span className="text-xl font-extrabold" style={{ color: getColor(streak) }}>{streak}× Streak! {praise}</span>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex gap-3 justify-center">
          <button onClick={addStreak} className="btn-correct">✓ Correct Answer</button>
          <button onClick={breakStreak} className="btn-wrong">✗ Wrong Answer</button>
        </div>
      </div>
      <ResearchNote text="Each streak tier changes 4 modalities simultaneously (visual, audio, haptic, text). Multi-sensory reinforcement is 3.2× more effective than single-channel. Tier colors follow gaming rarity: silver→gold→cyan→pink." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 8. SCREEN SHAKE
// ═══════════════════════════════════════════════════════════════════

function ShakeSection() {
  const [shaking, setShaking] = useState(false);
  const [shakingWeak, setShakingWeak] = useState(false);

  return (
    <Section id="shake" title="💥 Screen Shake" subtitle="Asymmetric displacement creates visceral 'impact' on wrong answers.">
      <div className="comparison-grid">
        <div className="demo-card p-5">
          <span className="tag tag-control mb-3 inline-block">Control — Subtle</span>
          <motion.div animate={shakingWeak ? { x: [0, -3, 3, -2, 2, 0] } : {}} transition={{ duration: 0.3 }} className="bg-[#1e3340] rounded-xl p-4 mb-3">
            <div className="text-sm font-bold text-[#ff4b4b]">✗ Incorrect</div>
            <div className="text-xs text-[#8b9ea7] mt-1">The answer is B</div>
          </motion.div>
          <button onClick={() => { setShakingWeak(true); playIncorrectSound(); setTimeout(() => setShakingWeak(false), 300); }} className="btn-outline w-full text-sm">Trigger</button>
        </div>
        <div className="demo-card p-5 border border-[rgba(255,75,75,0.15)]">
          <span className="tag tag-dopamine mb-3 inline-block">Dopamine — Full</span>
          <motion.div animate={shaking ? { x: [0, -8, 7, -6, 5, -3, 2, -1, 0], rotate: [0, -0.5, 0.5, -0.3, 0.3, 0, 0, 0, 0] } : {}} transition={{ duration: 0.5, ease: [0.36, 0.07, 0.19, 0.97] }} className="bg-[#1e3340] rounded-xl p-4 mb-3">
            <div className="text-sm font-bold text-[#ff4b4b]">✗ Incorrect</div>
            <div className="text-xs text-[#8b9ea7] mt-1">The answer is B</div>
          </motion.div>
          <button onClick={() => { setShaking(true); hapticHeavyImpact(); playIncorrectSound(); setTimeout(() => setShaking(false), 500); }} className="btn-wrong w-full text-sm">Trigger + Haptic</button>
        </div>
      </div>
      <ResearchNote text="Loss aversion: negative feedback must be ~2.5× as salient as positive. The asymmetric pattern (-8, 7, -6, 5...) mimics physical impact decay. Combined with heavy haptic for multi-sensory negative reinforcement." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 9. VARIABLE REWARDS
// ═══════════════════════════════════════════════════════════════════

function VariableRewardsSection() {
  const [results, setResults] = useState<{ xp: number; bonus: number | null; praise: string; streak: number }[]>([]);

  const roll = () => {
    const streak = Math.floor(Math.random() * 10) + 1;
    const baseXP = 10 + (streak > 1 ? streak * 2 : 0);
    const chance = streak >= 5 ? 0.35 : streak >= 3 ? 0.25 : 0.18;
    const bonus = Math.random() < chance ? 10 * (streak >= 5 ? 5 : streak >= 3 ? 3 : 2) : null;
    const praise = getPraise(streak);
    setResults(prev => [{ xp: baseXP, bonus, praise, streak }, ...prev].slice(0, 8));
    if (bonus) { playBonusSound(); hapticSuccess(); } else { playCorrectSound(); hapticCorrect(); }
  };

  return (
    <Section id="rewards" title="🎰 Variable Rewards" subtitle="Random bonus XP at 18-35% rate. Triple-variable structure: praise × bonus chance × bonus amount.">
      <div className="demo-card p-5">
        <button onClick={roll} className="btn-primary w-full mb-4">🎲 Simulate Answer (Random Streak)</button>
        <div className="space-y-2">
          <AnimatePresence>
            {results.map((r, i) => (
              <motion.div key={`${i}-${r.xp}-${r.bonus}`} initial={{ opacity: 0, x: -20, height: 0 }} animate={{ opacity: 1, x: 0, height: "auto" }} exit={{ opacity: 0, x: 20, height: 0 }}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#1e3340]">
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ color: getColor(r.streak), background: `${getColor(r.streak)}15` }}>×{r.streak}</span>
                <span className="text-sm font-bold text-[#58cc02]">+{r.xp} XP</span>
                {r.bonus && <motion.span initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} className="text-sm font-bold text-[#00d4ff]">⚡ +{r.bonus}</motion.span>}
                <span className="text-xs text-[#8b9ea7] ml-auto">{r.praise}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {results.length === 0 && <p className="text-center text-xs text-[#5a7080] py-4">Click to generate reward rolls</p>}
        </div>
      </div>
      <ResearchNote text="Nir Eyal's Hook Model: variable rewards create 'desire engines'. Three layers of variability: (1) praise text from 4 pools, (2) bonus XP at 18-35%, (3) bonus amount scales 2×/3×/5×. This triple-variable mirrors slot machines." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 10. MICRO-ANIMATIONS
// ═══════════════════════════════════════════════════════════════════

function MicroAnimationsSection() {
  const [demo, setDemo] = useState<string | null>(null);
  const trigger = (name: string) => { setDemo(name); hapticTap(); setTimeout(() => setDemo(null), 1500); };

  return (
    <Section id="micro" title="✨ Micro-Animations" subtitle="Subtle motion design that adds life and polish. Each uses different easing and physics.">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="demo-card p-4 text-center">
          <p className="text-xs font-bold text-white mb-3">Pop In</p>
          <div className="h-16 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {demo === "pop" && <motion.div key="pop" initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.3, 0.9, 1], opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }} className="w-12 h-12 rounded-full bg-[#58cc02] flex items-center justify-center text-white font-black text-lg">✓</motion.div>}
            </AnimatePresence>
          </div>
          <button onClick={() => trigger("pop")} className="btn-outline text-xs w-full">Trigger</button>
        </div>
        <div className="demo-card p-4 text-center">
          <p className="text-xs font-bold text-white mb-3">Slide Up</p>
          <div className="h-16 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              {demo === "slide" && <motion.div key="slide" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }} className="px-4 py-2 rounded-xl bg-[#1cb0f6] text-white text-sm font-bold">+10 XP</motion.div>}
            </AnimatePresence>
          </div>
          <button onClick={() => trigger("slide")} className="btn-outline text-xs w-full">Trigger</button>
        </div>
        <div className="demo-card p-4 text-center">
          <p className="text-xs font-bold text-white mb-3">Elastic</p>
          <div className="h-16 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {demo === "elastic" && <motion.div key="elastic" initial={{ scaleX: 0.3, scaleY: 1.5, opacity: 0 }} animate={{ scaleX: [0.3, 1.2, 0.9, 1.05, 1], scaleY: [1.5, 0.8, 1.1, 0.95, 1], opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="px-4 py-2 rounded-xl bg-[#ffc800] text-[#131f24] text-sm font-extrabold">🔥 STREAK!</motion.div>}
            </AnimatePresence>
          </div>
          <button onClick={() => trigger("elastic")} className="btn-outline text-xs w-full">Trigger</button>
        </div>
        <div className="demo-card p-4 text-center">
          <p className="text-xs font-bold text-white mb-3">Typewriter</p>
          <div className="h-16 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {demo === "type" && <TypewriterText key="type" text="Correct! +10 XP 🎯" />}
            </AnimatePresence>
          </div>
          <button onClick={() => trigger("type")} className="btn-outline text-xs w-full">Trigger</button>
        </div>
        <div className="demo-card p-4 text-center">
          <p className="text-xs font-bold text-white mb-3">Ripple Out</p>
          <div className="h-16 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {demo === "ripple" && (
                <motion.div key="ripple" className="relative">
                  <motion.div initial={{ scale: 0, opacity: 0.8 }} animate={{ scale: 3, opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 w-12 h-12 rounded-full bg-[#1cb0f6]" />
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }} className="w-12 h-12 rounded-full bg-[#1cb0f6] flex items-center justify-center text-white font-black">✓</motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button onClick={() => trigger("ripple")} className="btn-outline text-xs w-full">Trigger</button>
        </div>
        <div className="demo-card p-4 text-center">
          <p className="text-xs font-bold text-white mb-3">Particle Burst</p>
          <div className="h-16 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {demo === "particles" && (
                <motion.div key="particles" className="relative">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div key={i} initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={{ x: Math.cos((i / 8) * Math.PI * 2) * 30, y: Math.sin((i / 8) * Math.PI * 2) * 30, opacity: 0, scale: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className="absolute w-2 h-2 rounded-full" style={{ background: ["#58cc02", "#1cb0f6", "#ffc800", "#ff4b8a"][i % 4] }} />
                  ))}
                  <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} transition={{ duration: 0.3 }} className="text-2xl">⭐</motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button onClick={() => trigger("particles")} className="btn-outline text-xs w-full">Trigger</button>
        </div>
      </div>
      <ResearchNote text="Disney's 12 Principles of Animation apply to UI: Squash/Stretch (elastic), Anticipation (pop delay), Follow Through (bounce overshoot). Each micro-animation uses specific easing: [0.34, 1.56, 0.64, 1] for spring, [0.4, 0, 0.2, 1] for smooth slide." />
    </Section>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => { if (i <= text.length) { setDisplayed(text.slice(0, i)); i++; } else clearInterval(iv); }, 40);
    return () => clearInterval(iv);
  }, [text]);
  return <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-bold text-[#58cc02]">{displayed}<span className="animate-pulse">|</span></motion.span>;
}

// ═══════════════════════════════════════════════════════════════════
// 11. ACHIEVEMENTS
// ═══════════════════════════════════════════════════════════════════

function AchievementsSection() {
  const [toasts, setToasts] = useState<{ id: number; icon: string; title: string; desc: string; color: string }[]>([]);
  const nextId = useRef(0);

  const achievements = [
    { icon: "🔥", title: "First Streak!", desc: "Get 3 correct in a row", color: "#ffc800" },
    { icon: "⭐", title: "Perfect Round!", desc: "Answer all questions correctly", color: "#ff4b8a" },
    { icon: "⚡", title: "Speed Demon!", desc: "Answer in under 5 seconds", color: "#1cb0f6" },
    { icon: "💎", title: "Knowledge Master!", desc: "Complete 100 questions", color: "#c77dff" },
    { icon: "🎯", title: "Precision Strike!", desc: "10 correct in a row", color: "#58cc02" },
    { icon: "🌟", title: "Daily Champion!", desc: "Complete all daily questions", color: "#ff9600" },
  ];

  const showToast = (a: typeof achievements[0]) => {
    const id = nextId.current++;
    setToasts(prev => [...prev, { id, ...a }]);
    playAchievementSound(); hapticSuccess();
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  return (
    <Section id="achievements" title="🏆 Achievement Toasts" subtitle="Celebration popups for milestones. Slide in from right with spring physics.">
      <div className="fixed top-14 right-4 z-[80] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div key={t.id} initial={{ opacity: 0, x: 100, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 100, scale: 0.8 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="bg-[#1a2c35] border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3 shadow-2xl pointer-events-auto min-w-[240px]">
              <span className="text-2xl">{t.icon}</span>
              <div>
                <p className="text-sm font-extrabold" style={{ color: t.color }}>{t.title}</p>
                <p className="text-[10px] text-[#8b9ea7]">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {achievements.map(a => (
          <button key={a.title} onClick={() => showToast(a)} className="demo-card p-4 text-center hover:border-[rgba(255,255,255,0.1)] transition-all active:scale-95">
            <div className="text-2xl mb-2">{a.icon}</div>
            <div className="text-xs font-bold text-white">{a.title}</div>
            <div className="text-[10px] text-[#8b9ea7] mt-0.5">{a.desc}</div>
          </button>
        ))}
      </div>
      <ResearchNote text="Achievement systems activate the brain's collection instinct (Zeigarnik effect). Spring-physics toast animations feel 'alive' and demand attention. The 3-second auto-dismiss prevents banner blindness while ensuring the reward is registered." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 12. TIMER PRESSURE
// ═══════════════════════════════════════════════════════════════════

function TimerPressureSection() {
  const [time, setTime] = useState(30);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!running || time <= 0) return;
    const iv = setInterval(() => {
      setTime(t => {
        const next = Math.max(0, t - 1);
        if (next <= 5 && next > 0) playCountdownTick();
        if (next === 3) hapticWarning();
        if (next === 0) { setRunning(false); playTimerWarning(); hapticHeavyImpact(); }
        return next;
      });
    }, 1000 / speed);
    return () => clearInterval(iv);
  }, [running, time, speed]);

  const pct = (time / 30) * 100;
  const urgent = time <= 5 && time > 0;

  return (
    <Section id="timer" title="⏲ Timer Pressure" subtitle="Countdown creates urgency. Color shifts, pulsing, sound ticks, and haptic warnings escalate tension.">
      <div className="demo-card p-6">
        <div className="text-center mb-4">
          <motion.span key={time} initial={{ scale: urgent ? 1.3 : 1 }} animate={{ scale: 1, color: urgent ? "#ff4b4b" : time <= 10 ? "#ffc800" : "#e5e5e5" }} className={`text-5xl font-black ${urgent ? "timer-urgent" : ""}`}>{time}</motion.span>
          <p className="text-xs text-[#8b9ea7] mt-1">seconds remaining</p>
        </div>
        <div className="progress-track mb-4">
          <motion.div className={`progress-fill ${urgent ? "timer-bar-urgent" : ""}`} animate={{ width: `${pct}%`, background: urgent ? "#ff4b4b" : time <= 10 ? "#ffc800" : "#1cb0f6", boxShadow: urgent ? "0 0 12px rgba(255,75,75,0.5)" : "none" }} transition={{ duration: 0.3 }} />
        </div>
        <div className="flex gap-2 mb-3 justify-center">
          <button onClick={() => { setTime(30); setRunning(true); }} className="btn-primary text-sm">{running ? "Restart" : "Start Timer"}</button>
          <button onClick={() => setRunning(false)} className="btn-outline text-sm" disabled={!running}>Pause</button>
          <button onClick={() => { setTime(30); setRunning(false); }} className="btn-outline text-sm">Reset</button>
        </div>
        <div className="flex gap-2 justify-center">
          {[1, 2, 5].map(s => (
            <button key={s} onClick={() => setSpeed(s)} className={`px-3 py-1 rounded-lg text-xs font-bold ${speed === s ? "bg-[#1cb0f6] text-white" : "bg-[#1e3340] text-[#8b9ea7]"}`}>{s}× speed</button>
          ))}
        </div>
      </div>
      <ResearchNote text="Cialdini's Scarcity Principle: time pressure increases perceived value and urgency. Color shift (blue→yellow→red) uses traffic light psychology. Audio ticks at ≤5s create heart-racing urgency. Haptic warning at 3s adds physical dimension." />
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════
// 13. FULL QUIZ SIMULATION
// ═══════════════════════════════════════════════════════════════════

const SAMPLE_QUESTIONS = [
  { stem: "A 45-year-old man presents with crushing chest pain radiating to the left arm. ECG shows ST elevation in leads II, III, and aVF. Which coronary artery is most likely occluded?", options: [{ letter: "A", text: "Left anterior descending", correct: false }, { letter: "B", text: "Right coronary artery", correct: true }, { letter: "C", text: "Left circumflex", correct: false }, { letter: "D", text: "Left main coronary", correct: false }], correctAnswer: "B", explanation: "ST elevation in leads II, III, and aVF indicates inferior MI, supplied by the RCA in ~85% of cases." },
  { stem: "A 28-year-old woman presents with fatigue, weight gain, and cold intolerance. Lab shows elevated TSH and low free T4. What is the most likely diagnosis?", options: [{ letter: "A", text: "Graves' disease", correct: false }, { letter: "B", text: "Hashimoto's thyroiditis", correct: true }, { letter: "C", text: "Subacute thyroiditis", correct: false }, { letter: "D", text: "Thyroid adenoma", correct: false }], correctAnswer: "B", explanation: "Elevated TSH with low free T4 indicates primary hypothyroidism. Hashimoto's is the most common cause in iodine-sufficient areas." },
  { stem: "A 72-year-old man with atrial fibrillation presents with sudden onset of severe abdominal pain out of proportion to physical examination findings. What is the most likely diagnosis?", options: [{ letter: "A", text: "Acute pancreatitis", correct: false }, { letter: "B", text: "Perforated peptic ulcer", correct: false }, { letter: "C", text: "Acute mesenteric ischemia", correct: true }, { letter: "D", text: "Small bowel obstruction", correct: false }], correctAnswer: "C", explanation: "Pain out of proportion to exam + atrial fibrillation = classic acute mesenteric ischemia from SMA embolism." },
  { stem: "A newborn presents with bilious vomiting within the first 24 hours of life. Abdominal X-ray shows a 'double bubble' sign. What is the most likely diagnosis?", options: [{ letter: "A", text: "Pyloric stenosis", correct: false }, { letter: "B", text: "Duodenal atresia", correct: true }, { letter: "C", text: "Hirschsprung disease", correct: false }, { letter: "D", text: "Necrotizing enterocolitis", correct: false }], correctAnswer: "B", explanation: "Double bubble sign is pathognomonic for duodenal atresia. Associated with Down syndrome in ~30% of cases." },
  { stem: "A 55-year-old woman presents with progressive dyspnea. Chest X-ray shows bilateral hilar lymphadenopathy. Biopsy reveals non-caseating granulomas. What is the most likely diagnosis?", options: [{ letter: "A", text: "Tuberculosis", correct: false }, { letter: "B", text: "Lymphoma", correct: false }, { letter: "C", text: "Sarcoidosis", correct: true }, { letter: "D", text: "Lung adenocarcinoma", correct: false }], correctAnswer: "C", explanation: "Bilateral hilar lymphadenopathy with non-caseating granulomas is classic for sarcoidosis. TB granulomas are caseating." },
];

function FullSimulation({ canvasRef, cleanupRef }: { canvasRef: React.RefObject<HTMLCanvasElement | null>; cleanupRef: React.MutableRefObject<(() => void) | null> }) {
  const [mode, setMode] = useState<"standard" | "dopamine">("dopamine");
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [flashType, setFlashType] = useState<"correct" | "gold" | null>(null);
  const [praise, setPraise] = useState("");
  const [showCombo, setShowCombo] = useState(false);
  const [xpFloat, setXpFloat] = useState<{ amount: number; bonus: number | null } | null>(null);
  const [finished, setFinished] = useState(false);

  const q = SAMPLE_QUESTIONS[qIndex];
  const total = SAMPLE_QUESTIONS.length;
  const progress = ((qIndex + (answered ? 1 : 0)) / total) * 100;
  const endowed = Math.min(100, 8 + progress * 0.92);
  const displayProg = mode === "dopamine" ? (qIndex >= total - 2 && answered ? Math.min(100, endowed + 5) : endowed) : progress;

  const handleSelect = (letter: string) => {
    if (answered || revealing) return;
    setSelected(letter);
    if (mode === "dopamine") { hapticSelect(); playSelectSound(); }
  };

  const handleConfirm = () => {
    if (!selected || answered || revealing) return;
    const doReveal = () => {
      const correct = selected === q.correctAnswer;
      setAnswered(true);
      if (correct) {
        const s = streak + 1; setStreak(s); setScore(sc => sc + 1);
        if (mode === "dopamine") {
          setPraise(getPraise(s));
          setFlashType(s >= 5 && s % 5 === 0 ? "gold" : "correct");
          const baseXP = 10 + (s > 1 ? s * 2 : 0);
          const chance = s >= 5 ? 0.35 : s >= 3 ? 0.25 : 0.18;
          const bonus = Math.random() < chance ? 10 * (s >= 5 ? 5 : s >= 3 ? 3 : 2) : null;
          setXpFloat({ amount: baseXP, bonus });
          if (s >= 2) { setShowCombo(true); setTimeout(() => setShowCombo(false), 1800); }
          if (canvasRef.current) { cleanupRef.current?.(); const ct: ConfettiType = s >= 8 ? "epic" : s >= 5 ? "streak" : bonus ? "gold" : "correct"; cleanupRef.current = fireConfetti(canvasRef.current, ct); }
          if (s >= 8) { playEpicStreakSound(); hapticEpic(); } else if (s >= 5) { playBigStreakSound(); hapticBigStreak(); } else if (s >= 3) { playStreakSound(); hapticStreak(); } else { playCorrectSound(); hapticCorrect(); }
          if (bonus) setTimeout(() => playBonusSound(), 300);
          setTimeout(() => { setXpFloat(null); setFlashType(null); }, 1200);
        } else { playCorrectSound(); }
      } else {
        if (mode === "dopamine") { setShakeKey(k => k + 1); hapticHeavyImpact(); }
        setStreak(0); playIncorrectSound();
      }
    };
    if (mode === "dopamine") { setRevealing(true); playWhooshSound(); setTimeout(() => { setRevealing(false); doReveal(); }, 280); }
    else { doReveal(); }
  };

  const handleNext = () => {
    cleanupRef.current?.(); cleanupRef.current = null;
    if (qIndex < total - 1) { setQIndex(i => i + 1); setSelected(null); setAnswered(false); setFlashType(null); setShowCombo(false); setXpFloat(null); setRevealing(false); }
    else { setFinished(true); if (mode === "dopamine") playLevelUpSound(); }
  };

  const restart = () => { setQIndex(0); setSelected(null); setAnswered(false); setStreak(0); setScore(0); setFinished(false); setFlashType(null); setShowCombo(false); setXpFloat(null); setRevealing(false); setShakeKey(0); setPraise(""); };

  if (finished) {
    return (
      <Section id="sim" title="🎮 Full Quiz Simulation" subtitle={`Mode: ${mode === "dopamine" ? "Dopamine-Optimized" : "Standard"}`}>
        <div className="demo-card p-8 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }} className="text-5xl mb-4">🎉</motion.div>
          <h3 className="text-2xl font-black text-white mb-2">Quiz Complete!</h3>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-lg font-bold" style={{ color: score >= 4 ? "#58cc02" : score >= 3 ? "#ffc800" : "#ff4b4b" }}>{score}/{total} Correct ({Math.round(score / total * 100)}%)</motion.p>
          <p className="text-sm text-[#8b9ea7] mt-2 mb-6">{mode === "dopamine" ? "Notice how the escalating feedback made each correct answer feel progressively better?" : "Try the dopamine mode to feel the difference!"}</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={restart} className="btn-primary">Play Again</button>
            <button onClick={() => { restart(); setMode(mode === "dopamine" ? "standard" : "dopamine"); }} className="btn-outline">Try {mode === "dopamine" ? "Standard" : "Dopamine"} Mode</button>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section id="sim" title="🎮 Full Quiz Simulation" subtitle="Play 5 USMLE questions. Toggle between modes to feel the difference.">
      <div className="flex gap-2 mb-4">
        <button onClick={() => { restart(); setMode("standard"); }} className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "standard" ? "bg-[#1e3340] text-white border border-white/10" : "text-[#5a7080]"}`}>Standard</button>
        <button onClick={() => { restart(); setMode("dopamine"); }} className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "dopamine" ? "bg-[rgba(88,204,2,0.1)] text-[#58cc02] border border-[rgba(88,204,2,0.3)]" : "text-[#5a7080]"}`}>Dopamine ✨</button>
      </div>

      {mode === "dopamine" && (
        <>
          <AnimatePresence>
            {flashType && <motion.div key={flashType} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="fixed inset-0 z-50 pointer-events-none" style={{ background: flashType === "gold" ? "radial-gradient(ellipse at center 30%, rgba(255,200,0,0.1) 0%, transparent 55%)" : "radial-gradient(ellipse at center 30%, rgba(88,204,2,0.08) 0%, transparent 50%)" }} />}
          </AnimatePresence>
          <AnimatePresence>
            {xpFloat && (
              <motion.div key={`xp-${qIndex}`} initial={{ opacity: 0, y: 0, scale: 0.8 }} animate={{ opacity: [0, 1, 1, 0], y: -60, scale: [0.8, 1.1, 1, 1] }} transition={{ duration: 1 }} className="fixed top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none text-center">
                <span className="text-[#ffc800] font-extrabold text-lg drop-shadow-[0_0_12px_rgba(255,200,0,0.5)]">+{xpFloat.amount} XP</span>
                {xpFloat.bonus && <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}><span className="text-[#00d4ff] font-extrabold text-sm">⚡ +{xpFloat.bonus} BONUS</span></motion.div>}
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {showCombo && streak >= 2 && (
              <motion.div key={`combo-${streak}`} initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: [0.3, 1.2, 1] }} exit={{ opacity: 0, scale: 0.8 }} className="fixed top-36 left-1/2 -translate-x-1/2 z-50 pointer-events-none combo-glow">
                <span className="text-xl font-extrabold" style={{ color: getColor(streak) }}>{streak >= 8 ? "⭐" : streak >= 5 ? "🔥🔥" : "🔥"} {streak}× Streak!</span>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      <div className="demo-card p-5 overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-[#1cb0f6]">Q{qIndex + 1}/{total}</span>
          {mode === "dopamine" && streak >= 2 && (
            <motion.span key={streak} initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-[10px] font-extrabold px-2 py-0.5 rounded-lg" style={{ color: getColor(streak), background: `${getColor(streak)}20`, border: `1.5px solid ${getColor(streak)}50` }}>⚡ {streak}×</motion.span>
          )}
        </div>
        <div className="progress-track mb-5">
          <motion.div className="progress-fill" animate={{ width: `${displayProg}%`, background: mode === "dopamine" && answered && selected === q.correctAnswer ? displayProg >= 90 ? "linear-gradient(90deg, #58cc02, #ffc800)" : "#58cc02" : "#1cb0f6" }} transition={{ duration: 0.5 }} />
        </div>
        <motion.div key={qIndex} animate={mode === "dopamine" && shakeKey > 0 && answered && selected !== q.correctAnswer ? { x: [0, -8, 7, -6, 5, -3, 2, -1, 0], rotate: [0, -0.5, 0.5, -0.3, 0.3, 0, 0, 0, 0] } : {}} transition={{ duration: 0.5, ease: [0.36, 0.07, 0.19, 0.97] }}>
          <p className="text-[14px] text-white/90 leading-relaxed mb-5 font-medium">{q.stem}</p>
          <div className="space-y-2 mb-4">
            {q.options.map(opt => {
              const isSel = selected === opt.letter;
              const showRes = answered;
              let cls = "sim-option";
              if (showRes && opt.correct) cls += " sim-option-correct";
              else if (showRes && isSel && !opt.correct) cls += " sim-option-wrong";
              else if (isSel && !showRes) cls += " sim-option-selected";
              return (
                <motion.button key={opt.letter} onClick={() => handleSelect(opt.letter)} className={`${cls} w-full ${revealing && isSel ? "anticipation-pulse" : ""}`}
                  animate={showRes && opt.correct ? { scale: [1, 1.03, 1] } : showRes && isSel && !opt.correct ? { scale: [1, 0.97, 1] } : {}} transition={{ duration: 0.3 }}>
                  <span className="font-bold mr-2" style={{ color: showRes ? (opt.correct ? "#58cc02" : isSel ? "#ff4b4b" : "#5a7080") : isSel ? "#1cb0f6" : "#8b9ea7" }}>{opt.letter}.</span>{opt.text}
                </motion.button>
              );
            })}
          </div>
          {!answered && (
            mode === "dopamine" ? (
              <motion.button onClick={handleConfirm} disabled={!selected || revealing} animate={selected && !revealing ? { scale: [1, 1.04, 1] } : {}} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className={`btn-primary w-full ${!selected ? "opacity-50" : "pulse-glow"} ${revealing ? "animate-pulse opacity-70" : ""}`}>{revealing ? "Revealing..." : "Check Answer"}</motion.button>
            ) : (
              <button onClick={handleConfirm} disabled={!selected} className={`btn-primary w-full ${!selected ? "opacity-50" : ""}`}>Check Answer</button>
            )
          )}
          {answered && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 mb-3 ${selected === q.correctAnswer ? "bg-[rgba(88,204,2,0.08)]" : "bg-[rgba(255,75,75,0.08)]"}`}>
                <span className="text-xl">{selected === q.correctAnswer ? "✅" : "❌"}</span>
                <span className={`text-sm font-extrabold ${selected === q.correctAnswer ? "text-[#58cc02]" : "text-[#ff4b4b]"}`}>
                  {selected === q.correctAnswer ? (mode === "dopamine" ? praise : "Correct!") : `Incorrect — Answer: ${q.correctAnswer}`}
                </span>
              </motion.div>
              <p className="text-xs text-[#8b9ea7] mb-4 leading-relaxed">{q.explanation}</p>
              <button onClick={handleNext} className="btn-primary w-full">{qIndex < total - 1 ? "Continue →" : "See Results"}</button>
            </motion.div>
          )}
        </motion.div>
      </div>
      <ResearchNote text="The dopamine version combines ALL techniques: 280ms anticipation delay with pulsating button, whoosh sound on reveal, cascading confetti, escalating sounds/haptics, variable praise × bonus XP, endowed progress, and multi-sensory streak feedback." />
    </Section>
  );
}
