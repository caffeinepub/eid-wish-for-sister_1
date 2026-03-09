import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────
type Step =
  | "landing"
  | `wish-${number}`
  | "ready"
  | "password"
  | "eid-reveal"
  | "gift-boxes"
  | "gift-reveal"
  | "thankyou";

// ─── Data ───────────────────────────────────────────────────────────────────
const WISHES = [
  {
    id: "w0",
    emoji: "🌸",
    text: "May this Eid bring joy, peace, and countless blessings to your beautiful heart",
  },
  {
    id: "w1",
    emoji: "💝",
    text: "Wishing you an Eid filled with laughter, love, and the warmth of family bonds",
  },
  {
    id: "w2",
    emoji: "🌙",
    text: "May Allah shower His choicest blessings upon you this Eid and always",
  },
  {
    id: "w3",
    emoji: "✨",
    text: "May your Eid be as sweet as sevaiyan and as bright as the crescent moon",
  },
  {
    id: "w4",
    emoji: "🤗",
    text: "Sending you a thousand hugs and Eid wishes wrapped in love",
  },
  {
    id: "w5",
    emoji: "🤲",
    text: "May every prayer you make this Eid be answered with grace and mercy",
  },
  {
    id: "w6",
    emoji: "🌹",
    text: "You deserve all the happiness this world holds — Happy Eid, dear sister",
  },
  {
    id: "w7",
    emoji: "💫",
    text: "May this blessed day bring new beginnings and endless smiles to your life",
  },
  {
    id: "w8",
    emoji: "🥰",
    text: "Eid is more beautiful because you are in my life, my dearest Choti Gurya",
  },
  {
    id: "w9",
    emoji: "💖",
    text: "Wishing you peace that passes all understanding and love that never fades",
  },
];

const HEARTS_DATA = Array.from({ length: 20 }, (_, i) => ({
  id: `h-${i}`,
  left: `${(i * 5.3) % 100}%`,
  size: `${1 + (i % 5) * 0.5}rem`,
  duration: `${6 + (i % 5) * 2}s`,
  delay: `${(i % 8) * 1}s`,
  opacity: 0.15 + (i % 4) * 0.08,
  type: i % 3,
}));

const CONFETTI_DATA = Array.from({ length: 30 }, (_, i) => ({
  id: `c-${i}`,
  left: `${(i * 3.4) % 100}%`,
  emoji: ["✨", "🌸", "💖", "⭐", "🌟", "💫", "🎊"][i % 7],
  duration: `${2 + (i % 4) * 0.75}s`,
  delay: `${(i % 5) * 0.3}s`,
  size: `${1 + (i % 3) * 0.5}rem`,
}));

const LANDING_ROSES = [
  { id: "lr0", e: "🌹", delay: "0s" },
  { id: "lr1", e: "💕", delay: "0.3s" },
  { id: "lr2", e: "🌸", delay: "0.6s" },
  { id: "lr3", e: "💕", delay: "0.9s" },
  { id: "lr4", e: "🌹", delay: "1.2s" },
];

const WISH_PANEL_ROSES = [
  { id: "wr0", e: "🌹", delay: "0s" },
  { id: "wr1", e: "💖", delay: "0.4s" },
  { id: "wr2", e: "🌸", delay: "0.8s" },
];

const READY_SPARKLES = [
  { id: "rs0", e: "💫", delay: "0s" },
  { id: "rs1", e: "🌹", delay: "0.25s" },
  { id: "rs2", e: "💖", delay: "0.5s" },
  { id: "rs3", e: "🌸", delay: "0.75s" },
  { id: "rs4", e: "💫", delay: "1s" },
];

const GIFT_SPARKLES = [
  { id: "gs0", e: "✨", delay: "0s" },
  { id: "gs1", e: "🌸", delay: "0.2s" },
  { id: "gs2", e: "💫", delay: "0.4s" },
  { id: "gs3", e: "🌸", delay: "0.6s" },
  { id: "gs4", e: "✨", delay: "0.8s" },
];

const REVEAL_SPARKLES = [
  { id: "rev0", e: "🎉", delay: "0s" },
  { id: "rev1", e: "💖", delay: "0.2s" },
  { id: "rev2", e: "🎊", delay: "0.4s" },
  { id: "rev3", e: "💕", delay: "0.6s" },
  { id: "rev4", e: "🎉", delay: "0.8s" },
];

const THANKYOU_HEARTS = [
  { id: "th0", e: "💕", delay: "0s" },
  { id: "th1", e: "🌹", delay: "0.2s" },
  { id: "th2", e: "💖", delay: "0.4s" },
  { id: "th3", e: "🌸", delay: "0.6s" },
  { id: "th4", e: "💝", delay: "0.8s" },
  { id: "th5", e: "🌹", delay: "1s" },
  { id: "th6", e: "💕", delay: "1.2s" },
];

const CARD_SPARKLES_POS = [
  { id: "cs0", top: "12%", left: "8%", delay: "0s", size: "0.9rem" },
  { id: "cs1", top: "25%", left: "88%", delay: "0.3s", size: "1.1rem" },
  { id: "cs2", top: "60%", left: "15%", delay: "0.6s", size: "0.7rem" },
  { id: "cs3", top: "75%", left: "80%", delay: "0.9s", size: "1rem" },
  { id: "cs4", top: "45%", left: "5%", delay: "1.2s", size: "0.8rem" },
  { id: "cs5", top: "20%", left: "50%", delay: "1.5s", size: "0.9rem" },
  { id: "cs6", top: "85%", left: "40%", delay: "1.8s", size: "0.75rem" },
  { id: "cs7", top: "5%", left: "70%", delay: "2.1s", size: "1rem" },
];

const RING_SPARKLES = [
  { id: "ring0", s: "✦", angle: 0 },
  { id: "ring1", s: "✧", angle: 1 },
  { id: "ring2", s: "✦", angle: 2 },
  { id: "ring3", s: "✧", angle: 3 },
  { id: "ring4", s: "✦", angle: 4 },
  { id: "ring5", s: "✧", angle: 5 },
];

const REVEAL_NAMES = [
  { id: "rn0", part: "✦", isSymbol: true },
  { id: "rn1", part: "Choti Gurya", isSymbol: false },
  { id: "rn2", part: "✦", isSymbol: true },
  { id: "rn3", part: "Tooba Iqbal", isSymbol: false },
  { id: "rn4", part: "✦", isSymbol: true },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
function randomBtnPos(prevX: number, prevY: number) {
  // Keep button well within viewport: x 10-80%, y 10-78% (accounting for button size ~160px wide, ~56px tall)
  let x: number;
  let y: number;
  let attempts = 0;
  do {
    x = 10 + Math.random() * 70; // 10–80
    y = 10 + Math.random() * 68; // 10–78
    attempts++;
  } while (
    attempts < 20 &&
    Math.abs(x - prevX) < 15 &&
    Math.abs(y - prevY) < 15
  );
  return { x, y };
}

// ─── Floating Hearts Background ────────────────────────────────────────────
function FloatingHearts() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {HEARTS_DATA.map((h) => (
        <span
          key={h.id}
          className="absolute animate-float-heart select-none"
          style={{
            left: h.left,
            bottom: "-10%",
            fontSize: h.size,
            animationDuration: h.duration,
            animationDelay: h.delay,
            opacity: h.opacity,
          }}
        >
          {h.type === 0 ? "💖" : h.type === 1 ? "🌹" : "💕"}
        </span>
      ))}
    </div>
  );
}

// ─── Confetti ────────────────────────────────────────────────────────────────
function Confetti() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    >
      {CONFETTI_DATA.map((c) => (
        <span
          key={c.id}
          className="absolute animate-confetti-fall"
          style={{
            left: c.left,
            top: "-5%",
            fontSize: c.size,
            animationDuration: c.duration,
            animationDelay: c.delay,
          }}
        >
          {c.emoji}
        </span>
      ))}
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState<Step>("landing");
  const [name, setName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Running button state
  const [clickCount, setClickCount] = useState(0);
  const [btnPos, setBtnPos] = useState({ x: 50, y: 70 });

  const goTo = useCallback((s: Step) => {
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const currentWishIndex =
    typeof step === "string" && step.startsWith("wish-")
      ? Number.parseInt(step.replace("wish-", ""), 10)
      : -1;

  const handleWishNext = () => {
    if (currentWishIndex < 9) {
      goTo(`wish-${currentWishIndex + 1}`);
    } else {
      goTo("ready");
    }
  };

  const handlePasswordSubmit = () => {
    if (nameInput.trim()) {
      setName(nameInput.trim());
      setShowConfetti(true);
      goTo("eid-reveal");
      setTimeout(() => setShowConfetti(false), 4000);
    }
  };

  const handleRunningButtonClick = () => {
    if (clickCount >= 9) {
      // 10th tap → proceed
      goTo("wish-0");
    } else {
      const newCount = clickCount + 1;
      setClickCount(newCount);
      const next = randomBtnPos(btnPos.x, btnPos.y);
      setBtnPos(next);
    }
  };

  // Reset running button state when returning to landing
  useEffect(() => {
    if (step === "landing") {
      setClickCount(0);
      setBtnPos({ x: 50, y: 70 });
    }
  }, [step]);

  useEffect(() => {
    if (step === "password" && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [step]);

  const pageVariants = {
    initial: { opacity: 0, y: 40, scale: 0.97 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
      },
    },
    exit: { opacity: 0, y: -30, scale: 0.97, transition: { duration: 0.35 } },
  };

  return (
    <div className="valentine-bg min-h-screen w-full flex flex-col items-center justify-center">
      <FloatingHearts />
      {showConfetti && <Confetti />}

      <AnimatePresence mode="wait">
        {/* ── STEP: LANDING ──────────────────────────────────────── */}
        {step === "landing" && (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center w-full"
            style={{ position: "relative", overflow: "hidden" }}
          >
            {/* Decorations */}
            <div className="relative mb-8">
              <div
                className="w-48 h-48 rounded-full border-2 border-pink-400/40 flex items-center justify-center animate-pulse-ring"
                style={{
                  boxShadow: "0 0 60px 10px oklch(0.65 0.22 355 / 0.3)",
                }}
              >
                <div className="w-36 h-36 rounded-full border border-pink-300/30 flex items-center justify-center">
                  <span className="text-7xl animate-heartbeat">💖</span>
                </div>
              </div>
              {RING_SPARKLES.map((rs) => (
                <span
                  key={rs.id}
                  className="absolute text-pink-300 text-xs animate-sparkle-float"
                  style={{
                    top: `${50 + 52 * Math.sin((rs.angle * Math.PI * 2) / 6)}%`,
                    left: `${50 + 52 * Math.cos((rs.angle * Math.PI * 2) / 6)}%`,
                    animationDelay: `${rs.angle * 0.5}s`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {rs.s}
                </span>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <p className="font-dancing text-pink-300/70 text-lg tracking-widest uppercase mb-2">
                A Special Message For You
              </p>
              <h1
                className="font-dancing shimmer-text text-6xl md:text-8xl font-bold leading-tight mb-3"
                style={{ textShadow: "none" }}
              >
                Happy Eid
              </h1>
              <h2
                className="font-dancing shimmer-text text-5xl md:text-7xl font-bold leading-tight mb-6"
                style={{ textShadow: "none" }}
              >
                Mubarak
              </h2>
              <p className="font-playfair text-pink-200/80 text-lg italic mb-10 max-w-md mx-auto">
                "A gift of love, wrapped in the warmth of Eid..."
              </p>
            </motion.div>

            <div className="mt-4 flex gap-6 text-3xl">
              {LANDING_ROSES.map((r) => (
                <span
                  key={r.id}
                  className="animate-sparkle-float"
                  style={{ animationDelay: r.delay }}
                >
                  {r.e}
                </span>
              ))}
            </div>

            {/* Running Button — absolutely positioned over the whole screen */}
            <motion.button
              key={`btn-${clickCount}`}
              type="button"
              data-ocid="landing.primary_button"
              onClick={handleRunningButtonClick}
              className="btn-glow absolute z-20 px-8 py-4 rounded-full text-xl font-bold text-white flex flex-col items-center gap-1"
              style={{
                left: `${btnPos.x}%`,
                top: `${btnPos.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              animate={{
                left: `${btnPos.x}%`,
                top: `${btnPos.y}%`,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
              whileTap={{ scale: 0.9, rotate: [0, -6, 6, 0] }}
              whileHover={{ scale: 1.08 }}
            >
              <span>{clickCount >= 9 ? "Got Me! 🎉" : "Click Here 💖"}</span>
              <span
                className="text-xs font-normal opacity-80 font-dancing"
                style={{ fontSize: "0.7rem" }}
              >
                {clickCount + 1} / 10
              </span>
            </motion.button>

            {/* Hint text — show only for first 2 taps */}
            <AnimatePresence>
              {clickCount < 2 && (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="font-dancing text-pink-300/60 text-base mt-8 animate-sparkle-float"
                  style={{ animationDelay: "0.5s" }}
                >
                  Catch me if you can! 😝
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── STEP: WISHES (0–9) ─────────────────────────────────── */}
        {currentWishIndex >= 0 && (
          <motion.div
            key={`wish-${currentWishIndex}`}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 min-h-screen flex flex-col md:flex-row items-stretch gap-6"
          >
            {/* Left: Decorative Valentine Panel */}
            <div className="glass-card rounded-3xl p-6 flex flex-col items-center justify-center gap-4 md:w-2/5">
              <span className="text-6xl animate-heartbeat">💌</span>
              <h3 className="font-dancing text-3xl text-pink-200 text-center">
                Dear Sister
              </h3>
              <p className="font-playfair italic text-pink-300/70 text-sm text-center">
                Each wish carries a piece of my heart 🌸
              </p>
              <div className="flex gap-3 text-2xl mt-2">
                {WISH_PANEL_ROSES.map((r) => (
                  <span
                    key={r.id}
                    className="animate-sparkle-float"
                    style={{ animationDelay: r.delay }}
                  >
                    {r.e}
                  </span>
                ))}
              </div>
              {/* Progress dots */}
              <div className="flex gap-2 mt-4 flex-wrap justify-center">
                {WISHES.map((w, i) => (
                  <div
                    key={w.id}
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      background:
                        i <= currentWishIndex
                          ? "oklch(0.65 0.22 355)"
                          : "oklch(0.40 0.08 355 / 0.4)",
                      boxShadow:
                        i === currentWishIndex
                          ? "0 0 8px oklch(0.65 0.22 355)"
                          : "none",
                    }}
                  />
                ))}
              </div>
              <p className="font-dancing text-pink-400 text-sm mt-1">
                {currentWishIndex + 1} / 10
              </p>
            </div>

            {/* Right: Wish Card */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6">
              <motion.div
                key={`wish-card-${currentWishIndex}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  ease: [0.34, 1.56, 0.64, 1] as [
                    number,
                    number,
                    number,
                    number,
                  ],
                }}
                className="glass-card rounded-3xl p-8 md:p-10 w-full relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 text-pink-300/30 text-5xl font-serif">
                  ❝
                </div>
                <div className="absolute bottom-4 left-4 text-pink-300/30 text-5xl font-serif rotate-180">
                  ❝
                </div>
                <div className="text-center mb-6">
                  <span className="text-5xl">
                    {WISHES[currentWishIndex].emoji}
                  </span>
                </div>
                <p
                  className="font-playfair italic text-center text-xl md:text-2xl leading-relaxed"
                  style={{
                    color: "oklch(0.93 0.08 20)",
                    textShadow: "0 2px 10px oklch(0.65 0.22 355 / 0.3)",
                  }}
                >
                  {WISHES[currentWishIndex].text}
                </p>
                <div className="flex justify-center gap-2 mt-6 text-pink-300/50 text-sm tracking-widest">
                  ✦ ✦ ✦
                </div>
              </motion.div>

              <motion.button
                data-ocid="wish.primary_button"
                onClick={handleWishNext}
                className="btn-glow px-8 py-3.5 rounded-full text-xl font-bold text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentWishIndex < 9 ? "Click Here →" : "Continue 💕"}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ── STEP: READY ────────────────────────────────────────── */}
        {step === "ready" && (
          <motion.div
            key="ready"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center gap-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.2,
                duration: 0.8,
                ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
              }}
              className="text-7xl"
            >
              🎀
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              <p className="font-dancing text-pink-300/60 text-xl tracking-widest uppercase mb-3">
                ✦ A Special Surprise Awaits ✦
              </p>
              <h2 className="font-dancing shimmer-text text-5xl md:text-6xl font-bold mb-4">
                Are You Ready?
              </h2>
              <p className="font-playfair italic text-pink-200/70 text-lg max-w-md mx-auto">
                Something magical is prepared just for you, dear Choti Gurya 🌸
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                type="button"
                data-ocid="ready.button.1"
                onClick={() => goTo("password")}
                className="btn-glow px-8 py-4 rounded-full text-xl font-bold text-white"
              >
                Are YOU Ready 💕
              </button>
              <button
                type="button"
                data-ocid="ready.button.2"
                onClick={() => goTo("password")}
                className="btn-glow px-8 py-4 rounded-full text-xl font-bold text-white"
              >
                R U Ready 🌸
              </button>
            </motion.div>

            <div className="flex gap-4 text-2xl">
              {READY_SPARKLES.map((r) => (
                <span
                  key={r.id}
                  className="animate-sparkle-float"
                  style={{ animationDelay: r.delay }}
                >
                  {r.e}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── STEP: PASSWORD ─────────────────────────────────────── */}
        {step === "password" && (
          <motion.div
            key="password"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.2,
                duration: 0.7,
                ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
              }}
              className="glass-card rounded-3xl p-10 md:p-14 w-full max-w-lg text-center"
            >
              <div className="flex items-center justify-center gap-3 mb-8">
                <span className="text-pink-400/60 text-2xl">─</span>
                <h2 className="font-dancing text-3xl md:text-4xl text-pink-200 tracking-wider">
                  Password Bar
                </h2>
                <span className="text-pink-400/60 text-2xl">─</span>
              </div>

              <div className="text-4xl mb-6 animate-heartbeat">🔐</div>

              <label
                htmlFor="name-input"
                className="font-playfair italic text-pink-200 text-lg block mb-5"
              >
                Write Name of Your Person
              </label>

              <div className="relative mb-8">
                <input
                  id="name-input"
                  ref={inputRef}
                  data-ocid="password.input"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handlePasswordSubmit()}
                  placeholder="Type here..."
                  className="w-full bg-transparent font-dancing text-2xl text-center text-pink-100 pb-3 outline-none"
                  style={{
                    borderBottom: "2px solid oklch(0.65 0.22 355 / 0.6)",
                    caretColor: "oklch(0.65 0.22 355)",
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 h-0.5 transition-all duration-500"
                  style={{
                    width: nameInput ? "100%" : "0%",
                    background: "oklch(0.65 0.22 355)",
                    boxShadow: "0 0 8px oklch(0.65 0.22 355 / 0.8)",
                  }}
                />
              </div>

              <button
                type="button"
                data-ocid="password.submit_button"
                onClick={handlePasswordSubmit}
                disabled={!nameInput.trim()}
                className="btn-glow px-10 py-3.5 rounded-full text-xl font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next →
              </button>

              <p className="font-playfair italic text-pink-300/40 text-sm mt-4">
                (or press Enter)
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* ── STEP: EID REVEAL ───────────────────────────────────── */}
        {step === "eid-reveal" && (
          <motion.div
            key="eid-reveal"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center gap-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                delay: 0.2,
                duration: 1,
                ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
              }}
              className="glass-card rounded-3xl p-10 md:p-16 max-w-2xl w-full relative overflow-hidden"
            >
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {CARD_SPARKLES_POS.map((sp) => (
                  <span
                    key={sp.id}
                    className="absolute text-yellow-300 animate-sparkle-float"
                    style={{
                      top: sp.top,
                      left: sp.left,
                      animationDelay: sp.delay,
                      fontSize: sp.size,
                    }}
                  >
                    ✦
                  </span>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
              >
                <p className="font-dancing text-pink-300/70 text-xl tracking-widest uppercase mb-4">
                  ✦ ✦ ✦
                </p>
                <h1
                  className="font-dancing shimmer-text font-bold leading-none mb-2"
                  style={{ fontSize: "clamp(3rem, 10vw, 6rem)" }}
                >
                  Eid Mubarak
                </h1>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="flex flex-wrap items-center justify-center gap-2 mt-4 mb-6"
                >
                  {REVEAL_NAMES.map((rn) => (
                    <span
                      key={rn.id}
                      className={
                        rn.isSymbol
                          ? "text-pink-400 text-xl"
                          : "font-dancing font-bold text-2xl md:text-3xl shimmer-text"
                      }
                    >
                      {rn.part}
                    </span>
                  ))}
                </motion.div>

                {name && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.6 }}
                    className="font-playfair italic text-pink-200/80 text-lg"
                  >
                    With love from{" "}
                    <span
                      className="font-dancing text-2xl not-italic"
                      style={{ color: "oklch(0.88 0.15 20)" }}
                    >
                      {name}
                    </span>{" "}
                    💖
                  </motion.p>
                )}
              </motion.div>
            </motion.div>

            {/* Urdu Verse */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.9 }}
              className="glass-card rounded-3xl p-8 md:p-10 max-w-xl w-full"
            >
              <p className="font-dancing text-pink-400/60 tracking-widest text-sm mb-4 text-center">
                ✦ شاعری ✦
              </p>
              <p className="urdu-verse">
                تیری قربتوں کے لمحے پھول جیسے
                <br />
                اور پھولوں کی عمریں مختصر ہیں
              </p>
              <div className="flex justify-center mt-4 gap-2 text-pink-300/50 text-sm tracking-widest">
                ✦ ✦ ✦
              </div>
            </motion.div>

            <motion.button
              data-ocid="eid-reveal.primary_button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 2.2,
                duration: 0.6,
                ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
              }}
              onClick={() => goTo("gift-boxes")}
              className="btn-glow px-10 py-4 rounded-full text-2xl font-bold text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              NEXT 💝
            </motion.button>
          </motion.div>
        )}

        {/* ── STEP: GIFT BOXES ───────────────────────────────────── */}
        {step === "gift-boxes" && (
          <motion.div
            key="gift-boxes"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center gap-8"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <p className="font-dancing text-pink-300/70 text-xl tracking-widest uppercase mb-3">
                ✦ A Gift Awaits ✦
              </p>
              <h2 className="font-dancing shimmer-text text-5xl md:text-6xl font-bold">
                Pick a Gift for You!
              </h2>
              <p className="font-playfair italic text-pink-200/60 text-base mt-3">
                Choose one... or maybe both? 🌸
              </p>
            </motion.div>

            <div className="flex gap-8 md:gap-16 items-center">
              {([1, 2] as const).map((n) => (
                <motion.button
                  key={`gift-${n}`}
                  data-ocid={`gift.item.${n}`}
                  onClick={() => goTo("gift-reveal")}
                  initial={{ opacity: 0, scale: 0, rotate: n === 1 ? -15 : 15 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.4 + (n - 1) * 0.2,
                    duration: 0.8,
                    ease: [0.34, 1.56, 0.64, 1] as [
                      number,
                      number,
                      number,
                      number,
                    ],
                  }}
                  whileHover={{ scale: 1.1, rotate: n === 1 ? 5 : -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="glass-card rounded-3xl p-8 cursor-pointer border-0 flex flex-col items-center gap-3 group"
                  style={{
                    boxShadow: "0 8px 40px oklch(0.65 0.22 355 / 0.25)",
                  }}
                >
                  <span
                    className="animate-bounce-gift block"
                    style={{
                      fontSize: "5rem",
                      lineHeight: 1,
                      animationDelay: `${(n - 1) * 0.4}s`,
                      filter:
                        "drop-shadow(0 4px 12px oklch(0.65 0.22 355 / 0.5))",
                    }}
                  >
                    🎁
                  </span>
                  <span className="font-dancing text-pink-300 text-lg group-hover:text-pink-100 transition-colors">
                    Gift #{n}
                  </span>
                </motion.button>
              ))}
            </div>

            <div className="flex gap-3 text-2xl">
              {GIFT_SPARKLES.map((g) => (
                <span
                  key={g.id}
                  className="animate-sparkle-float"
                  style={{ animationDelay: g.delay }}
                >
                  {g.e}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── STEP: GIFT REVEAL ──────────────────────────────────── */}
        {step === "gift-reveal" && (
          <motion.div
            key="gift-reveal"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center gap-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.1,
                duration: 0.9,
                ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
              }}
              className="glass-card rounded-3xl p-10 md:p-14 max-w-lg w-full"
            >
              <div className="text-6xl mb-6">🎊</div>

              <p className="font-dancing text-pink-300/70 text-xl tracking-widest mb-4">
                ✦ You Got ✦
              </p>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="font-dancing shimmer-text text-4xl md:text-5xl font-bold mb-3"
              >
                Kia Mila?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.9,
                  duration: 0.8,
                  ease: [0.34, 1.56, 0.64, 1] as [
                    number,
                    number,
                    number,
                    number,
                  ],
                }}
                className="font-dancing text-3xl md:text-4xl font-bold"
                style={{ color: "oklch(0.92 0.12 20)" }}
              >
                Hostel Jaldi Aa kr 😄💕
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="flex justify-center gap-3 mt-6 text-2xl"
              >
                {REVEAL_SPARKLES.map((r) => (
                  <span
                    key={r.id}
                    className="animate-sparkle-float"
                    style={{ animationDelay: r.delay }}
                  >
                    {r.e}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <motion.button
              data-ocid="gift-reveal.primary_button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              onClick={() => {
                setShowConfetti(true);
                goTo("thankyou");
                setTimeout(() => setShowConfetti(false), 5000);
              }}
              className="btn-glow px-10 py-4 rounded-full text-2xl font-bold text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Continue 💖
            </motion.button>
          </motion.div>
        )}

        {/* ── STEP: THANK YOU ────────────────────────────────────── */}
        {step === "thankyou" && (
          <motion.div
            key="thankyou"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center gap-6"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.2,
                duration: 1.2,
                ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
              }}
              className="text-8xl animate-heartbeat"
            >
              💖
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="glass-card rounded-3xl p-10 md:p-14 max-w-xl w-full"
            >
              <p className="font-dancing text-pink-300/60 text-xl tracking-widest uppercase mb-4">
                ✦ From the Heart ✦
              </p>

              <h1
                className="font-dancing shimmer-text font-bold leading-none mb-4"
                style={{ fontSize: "clamp(3.5rem, 11vw, 7rem)" }}
              >
                Thank You
              </h1>

              <div className="flex items-center justify-center gap-2 text-3xl mb-4">
                💖
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.8 }}
                className="font-dancing text-3xl md:text-4xl font-bold"
                style={{ color: "oklch(0.92 0.12 20)" }}
              >
                Love you, Choti Gurya! ✨
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="font-playfair italic text-pink-200/60 text-base mt-3"
              >
                May every day of your life be as beautiful as this Eid 🌸
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9, duration: 0.6 }}
                className="flex justify-center gap-3 mt-6 text-3xl"
              >
                {THANKYOU_HEARTS.map((t) => (
                  <span
                    key={t.id}
                    className="animate-sparkle-float"
                    style={{ animationDelay: t.delay }}
                  >
                    {t.e}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <motion.button
              data-ocid="thankyou.secondary_button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 0.6 }}
              onClick={() => {
                setStep("landing");
                setName("");
                setNameInput("");
              }}
              className="font-dancing text-pink-300/50 text-base underline underline-offset-4 hover:text-pink-300/80 transition-colors"
            >
              ↩ Start Over
            </motion.button>

            <motion.footer
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 0.6 }}
              className="text-pink-300/30 text-xs font-playfair mt-2"
            >
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-pink-300/60 transition-colors"
              >
                caffeine.ai
              </a>
            </motion.footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
