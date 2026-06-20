import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * IntroLoader
 * ───────────
 * A code-editor style splash screen that:
 *  1. Types out a code snippet defining the developer's identity
 *  2. Shows a blinking terminal cursor while typing
 *  3. Reveals a "▶ Run" button once typing finishes
 *  4. Animates a fake mouse cursor moving to and "clicking" the Run button
 *  5. Plays a brief "executing" / success flash, then fades out
 *  6. Calls onFinish() so the parent can mount/reveal the Hero section
 *
 * Usage in App.tsx:
 *
 *   const [introDone, setIntroDone] = useState(false);
 *   return (
 *     <>
 *       {!introDone && <IntroLoader onFinish={() => setIntroDone(true)} />}
 *       {introDone && <Hero />}
 *       ...rest of page (only needs to mount after intro, or can stay mounted underneath)
 *     </>
 *   );
 */

interface IntroLoaderProps {
  onFinish: () => void;
  /** Skip the whole intro on repeat visits within the same session */
  skipIfSeen?: boolean;
}

type Token = { t: string; c?: string }; // text + optional color class

const codeLines: Token[][] = [
  [{ t: "const ", c: "kw" }, { t: "developer", c: "fn" }, { t: " = {", c: "pn" }],
  [{ t: "  name", c: "pr" }, { t: ": ", c: "pn" }, { t: '"Kalisetti Prem Kumar"', c: "str" }, { t: ",", c: "pn" }],
  [{ t: "  role", c: "pr" }, { t: ": ", c: "pn" }, { t: '"Full Stack Developer"', c: "str" }, { t: ",", c: "pn" }],
  [{ t: "  stack", c: "pr" }, { t: ": ", c: "pn" }, { t: "[", c: "pn" }, { t: '"React"', c: "str" }, { t: ", ", c: "pn" }, { t: '"Node"', c: "str" }, { t: ", ", c: "pn" }, { t: '"MongoDB"', c: "str" }, { t: "],", c: "pn" }],
  [{ t: "  status", c: "pr" }, { t: ": ", c: "pn" }, { t: '"available"', c: "str" }, { t: ",", c: "pn" }],
  [{ t: "};", c: "pn" }],
  [{ t: "", c: "pn" }],
  [{ t: "render", c: "fn" }, { t: "(developer)", c: "pn" }, { t: ";", c: "pn" }],
];

const tokenColor: Record<string, string> = {
  kw: "#c792ea",   // const
  fn: "#82aaff",   // function/identifier
  pr: "#f97316",   // property name (brand orange)
  str: "#c3e88d",  // string
  pn: "#9aa0c4",   // punctuation / default
};

const FULL_TEXT = codeLines.map((line) => line.map((tok) => tok.t).join("")).join("\n");

export default function IntroLoader({ onFinish, skipIfSeen = false }: IntroLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [charCount, setCharCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [cursorAtButton, setCursorAtButton] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [executing, setExecuting] = useState(false);
  const runBtnRef = useRef<HTMLButtonElement>(null);
  const fakeCursorRef = useRef<HTMLDivElement>(null);

  // Optionally skip entirely if already seen this session
  useEffect(() => {
    if (skipIfSeen && sessionStorage.getItem("kpk-intro-seen") === "1") {
      setVisible(false);
      onFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Typewriter over the whole code block ──
  useEffect(() => {
    if (!visible) return;
    if (charCount >= FULL_TEXT.length) {
      setTypingDone(true);
      return;
    }
    const isPunct = /[{}\[\](),:;]/.test(FULL_TEXT[charCount] ?? "");
    const delay = isPunct ? 14 : 18 + Math.random() * 22;
    const id = setTimeout(() => setCharCount((c) => c + 1), delay);
    return () => clearTimeout(id);
  }, [charCount, visible]);

  // ── Once typing finishes: move fake cursor to Run button, click it ──
  useEffect(() => {
    if (!typingDone) return;

    const t1 = setTimeout(() => setCursorAtButton(true), 450); // start moving cursor
    const t2 = setTimeout(() => setClicked(true), 1450);       // "click"
    const t3 = setTimeout(() => setExecuting(true), 1650);     // show executing state
    const t4 = setTimeout(() => {
      sessionStorage.setItem("kpk-intro-seen", "1");
      setVisible(false);
    }, 2550); // fade out
    const t5 = setTimeout(() => onFinish(), 3050); // unmount / reveal hero after fade transition

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typingDone]);

  // Render the typed-so-far text with syntax coloring, preserving line breaks
  const renderTyped = () => {
    let remaining = charCount;
    return codeLines.map((line, li) => {
      const lineNodes: JSX.Element[] = [];
      for (let ti = 0; ti < line.length; ti++) {
        const tok = line[ti];
        if (remaining <= 0) break;
        const take = Math.min(tok.t.length, remaining);
        const slice = tok.t.slice(0, take);
        remaining -= take;
        lineNodes.push(
          <span key={ti} style={{ color: tokenColor[tok.c ?? "pn"] }}>
            {slice}
          </span>
        );
        if (take < tok.t.length) break; // stop mid-token
      }
      // account for the implicit "\n" between lines in FULL_TEXT
      if (li < codeLines.length - 1) remaining -= 1;
      return (
        <div key={li} style={{ minHeight: "1.6em" }}>
          {lineNodes}
        </div>
      );
    });
  };

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#04050f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {/* Background grid + glow, consistent with hero */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(249,115,22,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.035) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
              maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 520,
              height: 520,
              borderRadius: "50%",
              background: "rgba(249,115,22,0.08)",
              filter: "blur(100px)",
              pointerEvents: "none",
            }}
          />

          {/* Code editor card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: "relative",
              width: "min(640px, 90vw)",
              borderRadius: 14,
              overflow: "hidden",
              border: "1px solid rgba(249,115,22,0.18)",
              background: "rgba(10,12,26,0.92)",
              boxShadow: "0 30px 90px rgba(0,0,0,0.55), 0 0 60px rgba(249,115,22,0.08)",
              backdropFilter: "blur(10px)",
            }}
          >
            {/* Title bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 16px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f56" }} />
              <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ffbd2e" }} />
              <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#27c93f" }} />
              <span
                style={{
                  marginLeft: 10,
                  fontSize: "0.72rem",
                  color: "#6b7499",
                  letterSpacing: "0.04em",
                }}
              >
                portfolio.ts
              </span>
            </div>

            {/* Code body */}
            <div style={{ display: "flex", padding: "22px 20px 26px" }}>
              {/* Line numbers */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  paddingRight: 16,
                  userSelect: "none",
                  color: "#3a4060",
                  fontSize: "0.78rem",
                  lineHeight: "1.6em",
                }}
              >
                {codeLines.map((_, i) => (
                  <span key={i} style={{ minHeight: "1.6em" }}>
                    {i + 1}
                  </span>
                ))}
              </div>

              {/* Typed code */}
              <div
                style={{
                  fontSize: "0.92rem",
                  lineHeight: "1.6em",
                  whiteSpace: "pre",
                  flex: 1,
                  minHeight: `${codeLines.length * 1.6}em`,
                }}
              >
                {renderTyped()}
                {!typingDone && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 7,
                      height: "1.05em",
                      background: "#fbbf24",
                      marginLeft: 1,
                      animation: "kpk-intro-blink 0.9s step-end infinite",
                      verticalAlign: "text-bottom",
                    }}
                  />
                )}
              </div>
            </div>

            {/* Footer with Run button */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 12,
                padding: "14px 20px",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.015)",
              }}
            >
              <AnimatePresence>
                {executing && (
                  <motion.span
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{
                      fontSize: "0.72rem",
                      color: "#22c55e",
                      letterSpacing: "0.03em",
                    }}
                  >
                    ✓ compiled successfully
                  </motion.span>
                )}
              </AnimatePresence>

              <motion.button
                ref={runBtnRef}
                disabled
                animate={
                  typingDone
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 8 }
                }
                transition={{ duration: 0.35 }}
                style={{
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 20px",
                  borderRadius: 8,
                  border: "1px solid rgba(249,115,22,0.4)",
                  background: clicked
                    ? "#f97316"
                    : "rgba(249,115,22,0.1)",
                  color: clicked ? "#000" : "#f97316",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  letterSpacing: "0.05em",
                  cursor: "default",
                  transition: "background 0.25s, color 0.25s, box-shadow 0.25s",
                  boxShadow: clicked ? "0 0 28px rgba(249,115,22,0.55)" : "none",
                }}
              >
                <span style={{ fontSize: "0.7rem" }}>▶</span>
                Run
              </motion.button>
            </div>

            {/* ── Fake mouse cursor that travels to & "clicks" Run ── */}
            <AnimatePresence>
              {typingDone && (
                <motion.div
                  ref={fakeCursorRef}
                  initial={{ opacity: 0, x: "46%", y: "10%" }}
                  animate={
                    cursorAtButton
                      ? {
                          opacity: 1,
                          x: "85%",
                          y: "88%",
                          scale: clicked ? 0.82 : 1,
                        }
                      : { opacity: 1, x: "46%", y: "10%", scale: 1 }
                  }
                  transition={{
                    x: { duration: 0.85, ease: [0.65, 0, 0.35, 1] },
                    y: { duration: 0.85, ease: [0.65, 0, 0.35, 1] },
                    scale: { duration: 0.18 },
                  }}
                  style={{
                    position: "absolute",
                    zIndex: 5,
                    pointerEvents: "none",
                    filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.5))",
                  }}
                >
                  {/* click ripple */}
                  {clicked && (
                    <motion.span
                      initial={{ opacity: 0.7, scale: 0.3 }}
                      animate={{ opacity: 0, scale: 2.4 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      style={{
                        position: "absolute",
                        top: -10,
                        left: -10,
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        border: "2px solid #f97316",
                      }}
                    />
                  )}
                  {/* cursor arrow */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 2L20 11.5L12.4 13.2L9.3 20.5L4 2Z"
                      fill="#f1f3ff"
                      stroke="#04050f"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Bottom hint text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: typingDone ? 0 : 0.55 }}
            transition={{ duration: 0.4 }}
            style={{
              position: "absolute",
              bottom: 40,
              fontSize: "0.7rem",
              color: "#6b7499",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Compiling portfolio…
          </motion.p>

          <style>{`
            @keyframes kpk-intro-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}