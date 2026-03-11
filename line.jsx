import { useState, useEffect, useRef, useCallback } from "react";

// ─── ICONS ────────────────────────────────────────────────────────────────────
const IC = {
  bolt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  sparkles: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3L13.5 8.5L19 10L13.5 11.5L12 17L10.5 11.5L5 10L10.5 8.5Z"/><path d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2Z"/><path d="M5 15L5.5 16.5L7 17L5.5 17.5L5 19L4.5 17.5L3 17L4.5 16.5Z"/></svg>,
  layers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  chart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
  terminal: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>,
  cpu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>,
  code: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  star: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  lock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  arrow: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  zap: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  moon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  sun: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  menu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  x: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  mappin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  github: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
  twitter: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>,
  linkedin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
  puzzle: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  grid: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  book: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  feather: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>,
  infinity: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4z"/><path d="M12 12c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z"/></svg>,
  award: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>,
  cube: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>,
  send: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
};

// ─── THEME TOKENS ─────────────────────────────────────────────────────────────
const DARK = {
  bg: "#080c14", surface: "rgba(255,255,255,0.035)", surfaceHover: "rgba(255,255,255,0.06)",
  border: "rgba(255,255,255,0.07)", borderAccent: "rgba(99,102,241,0.3)",
  text: "#f1f5f9", textSub: "#94a3b8", textMuted: "#475569",
  accent: "#6366f1", accentHover: "#818cf8", accentGlow: "rgba(99,102,241,0.35)",
  cardBg: "rgba(255,255,255,0.025)", navBg: "rgba(8,12,20,0.88)",
  orb1: "rgba(99,102,241,0.12)", orb2: "rgba(139,92,246,0.08)",
  inputBg: "rgba(255,255,255,0.04)", inputBorder: "rgba(255,255,255,0.1)",
};
const LIGHT = {
  bg: "#f8f9ff", surface: "rgba(99,102,241,0.04)", surfaceHover: "rgba(99,102,241,0.08)",
  border: "rgba(99,102,241,0.12)", borderAccent: "rgba(99,102,241,0.35)",
  text: "#0f172a", textSub: "#334155", textMuted: "#64748b",
  accent: "#4f46e5", accentHover: "#6366f1", accentGlow: "rgba(99,102,241,0.2)",
  cardBg: "rgba(255,255,255,0.9)", navBg: "rgba(248,249,255,0.92)",
  orb1: "rgba(99,102,241,0.07)", orb2: "rgba(139,92,246,0.05)",
  inputBg: "rgba(255,255,255,0.8)", inputBorder: "rgba(99,102,241,0.2)",
};

// ─── CUSTOM CURSOR (desktop only) ─────────────────────────────────────────────
function CustomCursor({ theme }) {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setVisible(true);
    const move = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    };
    window.addEventListener("mousemove", move);
    let raf;
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;
      if (cursorRef.current) cursorRef.current.style.transform = `translate(${pos.current.x - 20}px, ${pos.current.y - 20}px)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  if (!visible) return null;
  return (
    <>
      <div ref={dotRef} style={{ position: "fixed", top: 0, left: 0, width: 8, height: 8, borderRadius: "50%", background: theme.accent, pointerEvents: "none", zIndex: 9999, mixBlendMode: "difference" }} />
      <div ref={cursorRef} style={{ position: "fixed", top: 0, left: 0, width: 40, height: 40, borderRadius: "50%", border: `1px solid ${theme.accent}66`, pointerEvents: "none", zIndex: 9998 }} />
    </>
  );
}

// ─── FLOATING ORBS ────────────────────────────────────────────────────────────
function FloatingOrbs({ theme }) {
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {[
        { size: 600, x: -5, y: -5, color: theme.orb1, dur: 20 },
        { size: 450, x: 65, y: 55, color: theme.orb2, dur: 26 },
        { size: 350, x: 15, y: 65, color: "rgba(59,130,246,0.06)", dur: 18 },
        { size: 280, x: 82, y: 8, color: "rgba(236,72,153,0.05)", dur: 22 },
      ].map((o, i) => (
        <div key={i} style={{
          position: "absolute", width: o.size, height: o.size,
          left: `${o.x}%`, top: `${o.y}%`, borderRadius: "50%",
          background: `radial-gradient(circle, ${o.color} 0%, transparent 70%)`,
          filter: "blur(50px)",
          animation: `floatOrb${i} ${o.dur}s ease-in-out infinite alternate`,
        }} />
      ))}
      <style>{`
        @keyframes floatOrb0{from{transform:translate(0,0)}to{transform:translate(60px,40px)}}
        @keyframes floatOrb1{from{transform:translate(0,0)}to{transform:translate(-80px,60px)}}
        @keyframes floatOrb2{from{transform:translate(0,0)}to{transform:translate(50px,-70px)}}
        @keyframes floatOrb3{from{transform:translate(0,0)}to{transform:translate(-40px,80px)}}
      `}</style>
    </div>
  );
}

// ─── TILT CARD ────────────────────────────────────────────────────────────────
function TiltCard({ children, style = {} }) {
  const ref = useRef(null);
  const isMobile = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  const handleMove = useCallback((e) => {
    if (isMobile || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`;
  }, [isMobile]);
  const handleLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(900px) rotateY(0) rotateX(0) translateZ(0)";
  }, []);
  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}
      style={{ transition: "transform 0.15s ease", willChange: "transform", ...style }}>
      {children}
    </div>
  );
}

// ─── LIQUID BUTTON ────────────────────────────────────────────────────────────
function Btn({ children, primary, onClick, style = {}, href }) {
  const [h, setH] = useState(false);
  const tag = href ? "a" : "button";
  const props = {
    href, onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "12px 26px", borderRadius: 999, cursor: "pointer",
      fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
      letterSpacing: "0.01em", textDecoration: "none",
      transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
      border: "none",
      ...(primary ? {
        background: h ? "linear-gradient(135deg,#818cf8,#a78bfa,#6366f1)" : "linear-gradient(135deg,#6366f1,#8b5cf6)",
        color: "#fff",
        boxShadow: h ? "0 0 36px rgba(99,102,241,0.55),0 8px 20px rgba(99,102,241,0.3)" : "0 4px 14px rgba(99,102,241,0.3)",
        transform: h ? "scale(1.05) translateY(-2px)" : "scale(1)",
      } : {
        background: "transparent",
        color: h ? "#818cf8" : "#94a3b8",
        border: "1px solid",
        borderColor: h ? "rgba(99,102,241,0.45)" : "rgba(255,255,255,0.12)",
        transform: h ? "scale(1.03) translateY(-1px)" : "scale(1)",
      }),
      ...style,
    },
  };
  return tag === "a"
    ? <a {...props}>{children}</a>
    : <button {...props}>{children}</button>;
}

function LightBtn({ children, primary, onClick, style = {}, href, theme }) {
  const [h, setH] = useState(false);
  const tag = href ? "a" : "button";
  const props = {
    href, onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "12px 26px", borderRadius: 999, cursor: "pointer",
      fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
      letterSpacing: "0.01em", textDecoration: "none",
      transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
      border: "none",
      ...(primary ? {
        background: h ? "linear-gradient(135deg,#6366f1,#4f46e5)" : "linear-gradient(135deg,#4f46e5,#6366f1)",
        color: "#fff",
        boxShadow: h ? "0 0 30px rgba(99,102,241,0.4)" : "0 4px 14px rgba(99,102,241,0.25)",
        transform: h ? "scale(1.05) translateY(-2px)" : "scale(1)",
      } : {
        background: h ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.05)",
        color: h ? "#4f46e5" : "#6366f1",
        border: "1px solid",
        borderColor: h ? "rgba(99,102,241,0.4)" : "rgba(99,102,241,0.2)",
        transform: h ? "scale(1.03) translateY(-1px)" : "scale(1)",
      }),
      ...style,
    },
  };
  return tag === "a"
    ? <a {...props}>{children}</a>
    : <button {...props}>{children}</button>;
}

// ─── COUNTER ─────────────────────────────────────────────────────────────────
function Counter({ end, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let s = 0; const step = end / 80;
        const t = setInterval(() => { s = Math.min(s + step, end); setVal(Math.floor(s)); if (s >= end) clearInterval(t); }, 20);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

// ─── MARQUEE ─────────────────────────────────────────────────────────────────
function Marquee({ items, theme }) {
  const doubled = [...items, ...items, ...items];
  return (
    <div style={{ overflow: "hidden", position: "relative", padding: "18px 0" }}>
      <div style={{ display: "flex", gap: 40, whiteSpace: "nowrap", animation: "marquee 35s linear infinite", width: "max-content" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 10, color: theme.textMuted, fontSize: 13, fontFamily: "'DM Mono', monospace", fontWeight: 500, letterSpacing: "0.06em" }}>
            <span style={{ color: theme.accent, width: 16, height: 16, display: "inline-block", opacity: 0.7 }}>{item.icon}</span>
            {item.text}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 100, background: `linear-gradient(90deg, ${theme.bg}, transparent)` }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 100, background: `linear-gradient(-90deg, ${theme.bg}, transparent)` }} />
    </div>
  );
}

// ─── ICON BADGE ───────────────────────────────────────────────────────────────
function IcBadge({ icon, color, size = 44 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: 14, background: `${color}18`, border: `1px solid ${color}33`, display: "flex", alignItems: "center", justifyContent: "center", color, flexShrink: 0 }}>
      <div style={{ width: size * 0.48, height: size * 0.48 }}>{icon}</div>
    </div>
  );
}

// ─── ICON GRID PREVIEW ────────────────────────────────────────────────────────
const allIcons = Object.values(IC);
function IconGridPreview({ theme }) {
  const [hovered, setHovered] = useState(null);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(44px, 1fr))", gap: 8 }}>
      {allIcons.map((ic, i) => (
        <div key={i}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          style={{
            aspectRatio: "1", borderRadius: 10,
            background: hovered === i ? `${theme.accent}22` : theme.surface,
            border: `1px solid ${hovered === i ? theme.accent + "55" : theme.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: hovered === i ? theme.accent : theme.textMuted,
            transition: "all 0.2s ease",
            transform: hovered === i ? "scale(1.15)" : "scale(1)",
            cursor: "pointer",
          }}>
          <div style={{ width: "52%", height: "52%" }}>{ic}</div>
        </div>
      ))}
    </div>
  );
}

// ─── SECTION LABEL ────────────────────────────────────────────────────────────
function SectionLabel({ text, theme }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `${theme.accent}14`, border: `1px solid ${theme.accent}30`, borderRadius: 999, padding: "5px 14px", marginBottom: 16 }}>
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: theme.accent, animation: "pulse 2s ease infinite" }} />
      <span style={{ color: theme.accent, fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>{text}</span>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const T = dark ? DARK : LIGHT;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Features", id: "features" },
    { label: "Icon Library", id: "library" },
    { label: "Docs", id: "docs" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  const BtnComp = dark ? Btn : LightBtn;

  const marqueeItems = [
    { icon: IC.bolt, text: "LIGHTNING FAST" }, { icon: IC.shield, text: "ENTERPRISE SECURE" },
    { icon: IC.layers, text: "INFINITELY SCALABLE" }, { icon: IC.globe, text: "GLOBALLY DISTRIBUTED" },
    { icon: IC.cpu, text: "AI-NATIVE" }, { icon: IC.code, text: "DEVELOPER FIRST" },
    { icon: IC.chart, text: "REAL-TIME ANALYTICS" }, { icon: IC.sparkles, text: "MAGIC DX" },
    { icon: IC.feather, text: "PIXEL PERFECT" }, { icon: IC.award, text: "AWARD WINNING" },
  ];

  const features = [
    { icon: IC.eye, color: "#6366f1", title: "Pixel-Perfect at Every Scale", desc: "Hand-crafted on a 24px grid with optical corrections for every size from 12px to 512px. No blur, no jagged edges — ever." },
    { icon: IC.layers, color: "#3b82f6", title: "12 Distinct Visual Styles", desc: "Outline, filled, duotone, bulk, broken, curved, sharp, gradient, thin, and more. One icon set, infinite design directions." },
    { icon: IC.cpu, color: "#a78bfa", title: "AI-Powered Semantic Search", desc: "Find the perfect icon using plain language. Our AI understands synonyms, context, and design intent — not just keyword matching." },
    { icon: IC.code, color: "#34d399", title: "Framework Native", desc: "First-class React, Vue, Svelte, and Angular packages. Tree-shakable, typed, and optimized for zero-runtime overhead." },
    { icon: IC.bolt, color: "#f59e0b", title: "Figma & Sketch Plugins", desc: "Drag-and-drop icons directly into your design files. Swap styles, resize, and recolor without leaving your canvas." },
    { icon: IC.shield, color: "#10b981", title: "CDN & Self-Hosted", desc: "Serve icons via our global CDN or download and self-host. Both options include automatic versioning and cache-busting." },
    { icon: IC.chart, color: "#fb7185", title: "Usage Analytics Dashboard", desc: "See which icons your team uses most, track adoption across projects, and identify gaps in your icon coverage." },
    { icon: IC.globe, color: "#60a5fa", title: "RTL & i18n Ready", desc: "All directional icons include automatic RTL mirroring. Fully compatible with internationalization standards and ARIA labels." },
    { icon: IC.puzzle, color: "#fbbf24", title: "Custom Icon Requests", desc: "Need something we don't have? Submit a request and our design team delivers within 72 hours on Pro plans." },
  ];

  const teamMembers = [
    { name: "Aria Chen", role: "Co-founder & CEO", emoji: "👩‍💼", color: "#6366f1", bio: "Former design lead at Figma. Obsessed with the intersection of design systems and developer tooling." },
    { name: "Marcus Lee", role: "Head of Design", emoji: "🎨", color: "#ec4899", bio: "10 years crafting icon systems for Fortune 500 companies. Every pixel is a decision." },
    { name: "Priya Sharma", role: "Lead Engineer", emoji: "⚙️", color: "#10b981", bio: "Built the Streamline API from the ground up. Formerly at Vercel. Believes DX is UX." },
    { name: "Tom Nakamura", role: "Community Lead", emoji: "🌍", color: "#f59e0b", bio: "Grew our designer community to 50k+. Hosts weekly design system workshops." },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setContactForm({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, fontFamily: "'DM Sans', sans-serif", overflowX: "hidden", transition: "background 0.4s, color 0.4s" }}>
      <CustomCursor theme={T} />
      <FloatingOrbs theme={T} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,300&family=DM+Mono:wght@400;500&family=Playfair+Display:ital,wght@1,700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        @media(pointer:fine){html{cursor:none}}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:${T.accent};border-radius:99px}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-33.33%)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.85)}to{opacity:1;transform:scale(1)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes breathe{0%,100%{box-shadow:0 0 20px ${T.accentGlow}}50%{box-shadow:0 0 44px ${T.accentGlow},0 0 80px ${T.orb1}}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        .nav-link-item{transition:color 0.2s,background 0.2s;border-radius:8px}
        .nav-link-item:hover{color:${T.accentHover} !important;background:${T.surface}}
        .feature-card:hover{transform:translateY(-4px)!important;border-color:${T.borderAccent}!important}
        .input-field:focus{outline:none;border-color:${T.accent}!important;box-shadow:0 0 0 3px ${T.accentGlow}}
        .doc-item:hover{background:${T.surfaceHover}!important;border-color:${T.borderAccent}!important;transform:translateX(4px)}
        .social-btn:hover{background:${T.accentGlow}!important;color:${T.accent}!important;border-color:${T.accent}!important}
      `}</style>

      {/* ══════════════ NAV ══════════════════════════════════════════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        padding: "0 clamp(16px, 4vw, 48px)",
        background: scrolled ? T.navBg : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid ${T.border}` : "none",
        transition: "all 0.35s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}>
        {/* Logo */}
        <button onClick={() => scrollTo("home")} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", animation: "breathe 3s ease-in-out infinite", flexShrink: 0 }}>
            <div style={{ width: 17, height: 17 }}>{IC.sparkles}</div>
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.03em", color: T.text }}>
            stream<span style={{ color: T.accent }}>line</span>
          </span>
        </button>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: 2, alignItems: "center", "@media(max-width:768px)": { display: "none" } }} className="desktop-nav">
          {navLinks.map(l => (
            <button key={l.id} onClick={() => scrollTo(l.id)} className="nav-link-item"
              style={{ background: "none", border: "none", cursor: "pointer", padding: "7px 14px", fontSize: 14, fontWeight: 500, fontFamily: "'DM Sans', sans-serif", color: activeSection === l.id ? T.accent : T.textSub, transition: "color 0.2s" }}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {/* Theme toggle */}
          <button onClick={() => setDark(!dark)} style={{
            width: 38, height: 38, borderRadius: 10, border: `1px solid ${T.border}`,
            background: T.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            color: T.textSub, transition: "all 0.2s", flexShrink: 0,
          }}>
            <div style={{ width: 17, height: 17 }}>{dark ? IC.sun : IC.moon}</div>
          </button>

          {/* Desktop CTA */}
          <div style={{ display: "flex", gap: 8 }} className="desktop-ctas">
            <BtnComp theme={T} onClick={() => alert("Sign In — would navigate to /signin")} style={{ padding: "9px 20px", fontSize: 13 }}>Sign in</BtnComp>
            <BtnComp primary theme={T} onClick={() => scrollTo("library")} style={{ padding: "9px 20px", fontSize: 13 }}>
              Get started <div style={{ width: 13, height: 13 }}>{IC.arrow}</div>
            </BtnComp>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} style={{
            width: 38, height: 38, borderRadius: 10, border: `1px solid ${T.border}`,
            background: T.surface, cursor: "pointer", display: "none", alignItems: "center", justifyContent: "center",
            color: T.textSub,
          }} className="hamburger">
            <div style={{ width: 18, height: 18 }}>{mobileOpen ? IC.x : IC.menu}</div>
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div style={{
          position: "fixed", top: 64, left: 0, right: 0, zIndex: 190,
          background: T.navBg, backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${T.border}`, padding: "16px 20px 24px",
          display: "flex", flexDirection: "column", gap: 4,
          animation: "fadeUp 0.2s ease",
        }}>
          {navLinks.map(l => (
            <button key={l.id} onClick={() => scrollTo(l.id)}
              style={{ background: activeSection === l.id ? `${T.accent}12` : "none", border: "none", cursor: "pointer", padding: "12px 16px", fontSize: 15, fontWeight: 500, fontFamily: "'DM Sans', sans-serif", color: activeSection === l.id ? T.accent : T.text, textAlign: "left", borderRadius: 10 }}>
              {l.label}
            </button>
          ))}
          <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
            <BtnComp theme={T} onClick={() => { setMobileOpen(false); alert("Sign In"); }} style={{ flex: 1, justifyContent: "center", padding: "11px 16px" }}>Sign in</BtnComp>
            <BtnComp primary theme={T} onClick={() => scrollTo("library")} style={{ flex: 1, justifyContent: "center", padding: "11px 16px" }}>Get started</BtnComp>
          </div>
        </div>
      )}

      {/* ══════════════ HERO ═════════════════════════════════════════ */}
      <section id="home" style={{ padding: "clamp(100px,12vw,160px) clamp(16px,4vw,48px) clamp(60px,8vw,100px)", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `${T.accent}14`, border: `1px solid ${T.accent}28`, borderRadius: 999, padding: "6px 16px 6px 10px", marginBottom: 28, animation: "scaleIn 0.5s ease 0.1s both" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.accent, animation: "pulse 2s ease infinite" }} />
            <span style={{ color: T.accent, fontSize: 12, fontWeight: 600, letterSpacing: "0.08em" }}>STREAMLINE 4.0 — NOW AVAILABLE</span>
          </div>

          <h1 style={{ fontSize: "clamp(44px,7.5vw,96px)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.04em", marginBottom: 22, animation: "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both" }}>
            <span style={{ background: dark ? "linear-gradient(135deg,#f1f5f9,#94a3b8)" : "linear-gradient(135deg,#0f172a,#334155)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Icons that</span>
            <br />
            <span style={{ background: "linear-gradient(135deg,#818cf8,#c084fc,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundSize: "200% auto", animation: "shimmer 4s linear infinite, fadeUp 0.8s ease 0.3s both" }}>
              <em style={{ fontFamily: "'Playfair Display',serif", fontStyle: "italic" }}>breathe.</em>
            </span>
          </h1>

          <p style={{ color: T.textSub, fontSize: "clamp(15px,2vw,19px)", lineHeight: 1.75, maxWidth: 560, margin: "0 auto 36px", animation: "fadeUp 0.8s ease 0.4s both" }}>
            The world's finest icon library — 30,000+ icons spanning every style, built for designers and developers who demand pixel-perfect precision.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.5s both" }}>
            <BtnComp primary theme={T} onClick={() => scrollTo("library")} style={{ fontSize: 15, padding: "14px 30px" }}>
              <div style={{ width: 16, height: 16 }}>{IC.bolt}</div> Browse Icons
            </BtnComp>
            <BtnComp theme={T} href="https://github.com/streamlinehq" style={{ fontSize: 15, padding: "14px 30px" }}>
              <div style={{ width: 16, height: 16 }}>{IC.github}</div> View on GitHub
            </BtnComp>
          </div>

          {/* Social proof pills */}
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginTop: 40, animation: "fadeUp 0.8s ease 0.6s both" }}>
            {[
              { icon: IC.star, val: "4.9/5", label: "on G2" },
              { icon: IC.users, val: "50k+", label: "Developers" },
              { icon: IC.grid, val: "30k+", label: "Icons" },
              { icon: IC.layers, val: "12", label: "Styles" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 16px", borderRadius: 999, background: T.cardBg, border: `1px solid ${T.border}`, backdropFilter: "blur(10px)" }}>
                <div style={{ width: 14, height: 14, color: T.accent }}>{item.icon}</div>
                <span style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{item.val}</span>
                <span style={{ color: T.textMuted, fontSize: 13 }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ BENTO GRID ════════════════════════════════════ */}
      <section style={{ padding: "0 clamp(16px,4vw,48px) clamp(60px,8vw,100px)", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 14 }}>

          {/* Card: Icon showcase */}
          <TiltCard style={{
            gridColumn: "span 8", gridRow: "span 1",
            borderRadius: 22, padding: "clamp(20px,3vw,36px)", overflow: "hidden",
            background: dark ? "linear-gradient(135deg,rgba(99,102,241,0.13),rgba(139,92,246,0.06))" : "linear-gradient(135deg,rgba(99,102,241,0.07),rgba(139,92,246,0.03))",
            border: `1px solid ${T.borderAccent}`,
            position: "relative", minHeight: 240,
          }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle, ${T.accent}20 1px, transparent 1px)`, backgroundSize: "28px 28px", opacity: 0.4, pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 20 }}>
                <IcBadge icon={IC.grid} color={T.accent} size={42} />
                <div>
                  <div style={{ color: T.text, fontWeight: 700, fontSize: 17 }}>30,000+ Icons, 12 Styles</div>
                  <div style={{ color: T.textMuted, fontSize: 13 }}>Hover any icon to preview</div>
                </div>
                <div style={{ marginLeft: "auto", padding: "4px 12px", borderRadius: 99, background: `${T.accent}14`, border: `1px solid ${T.accent}30`, color: T.accent, fontSize: 12, fontWeight: 600 }}>NEW 4.0</div>
              </div>
              <IconGridPreview theme={T} />
            </div>
          </TiltCard>

          {/* Card: Stats */}
          <div style={{ gridColumn: "span 4", display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { val: 99, suffix: "%", label: "Uptime SLA", icon: IC.zap, color: "#3b82f6", bar: true },
              { val: 50, suffix: "k+", label: "Developers", icon: IC.users, color: "#ec4899", bar: false },
            ].map((s, i) => (
              <TiltCard key={i} style={{
                borderRadius: 22, padding: 24, flex: 1,
                background: dark ? `linear-gradient(135deg,${s.color}18,${s.color}08)` : `linear-gradient(135deg,${s.color}10,${s.color}05)`,
                border: `1px solid ${s.color}25`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{s.label}</div>
                    <div style={{ fontSize: 42, fontWeight: 800, color: s.color, lineHeight: 1, letterSpacing: "-0.04em" }}><Counter end={s.val} suffix={s.suffix} /></div>
                  </div>
                  <IcBadge icon={s.icon} color={s.color} size={40} />
                </div>
                {s.bar && (
                  <div style={{ marginTop: 14, height: 4, borderRadius: 99, background: `${s.color}18` }}>
                    <div style={{ width: "99%", height: "100%", background: `linear-gradient(90deg,${s.color},${s.color}aa)`, borderRadius: 99, animation: "shimmer 2.5s linear infinite", backgroundSize: "200% auto" }} />
                  </div>
                )}
              </TiltCard>
            ))}
          </div>

          {/* Marquee */}
          <TiltCard style={{ gridColumn: "span 12", borderRadius: 22, overflow: "hidden", background: T.cardBg, border: `1px solid ${T.border}`, display: "flex", alignItems: "center" }}>
            <Marquee items={marqueeItems} theme={T} />
          </TiltCard>

          {/* Card: Code preview */}
          <TiltCard style={{
            gridColumn: "span 6", borderRadius: 22, padding: "clamp(18px,2.5vw,28px)", overflow: "hidden",
            background: dark ? "linear-gradient(135deg,rgba(245,158,11,0.09),rgba(217,119,6,0.03))" : "linear-gradient(135deg,rgba(245,158,11,0.06),rgba(217,119,6,0.02))",
            border: `1px solid ${dark ? "rgba(245,158,11,0.18)" : "rgba(245,158,11,0.2)"}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <IcBadge icon={IC.terminal} color="#f59e0b" size={36} />
              <span style={{ color: T.text, fontWeight: 600, fontSize: 15 }}>Developer API</span>
              <div style={{ marginLeft: "auto", padding: "3px 10px", borderRadius: 99, background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.25)", color: "#fbbf24", fontSize: 11, fontWeight: 600 }}>v4.0</div>
            </div>
            <div style={{ background: dark ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0.06)", borderRadius: 14, border: `1px solid ${T.border}`, padding: "16px 18px", fontFamily: "'DM Mono',monospace", fontSize: "clamp(11px,1.2vw,13px)" }}>
              <div style={{ display: "flex", gap: 5, marginBottom: 12 }}>
                {["#ef4444","#f59e0b","#10b981"].map(c => <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />)}
              </div>
              {[
                { t: "import", c: "#818cf8", r: ' { Bolt, Shield } from "@streamlinehq/icons"' },
                { t: "", c: "", r: "" },
                { t: "export default", c: "#a78bfa", r: " function App() {" },
                { t: "  return", c: "#818cf8", r: " (" },
                { t: "    <div", c: "#34d399", r: ' className="flex gap-2">' },
                { t: "      <Bolt", c: "#fb923c", r: ' size={24} color="#6366f1" />' },
                { t: "      <Shield", c: "#fb923c", r: ' size={24} color="#10b981" />' },
                { t: "    </div>", c: "#34d399", r: "" },
                { t: "  );", c: "#94a3b8", r: "" },
                { t: "}", c: "#94a3b8", r: "" },
              ].map((line, i) => (
                <div key={i} style={{ display: "flex", marginBottom: 2, animation: `fadeUp 0.3s ease ${0.8 + i * 0.07}s both` }}>
                  <span style={{ color: "#374151", marginRight: 14, userSelect: "none", minWidth: 18, fontSize: 11 }}>{i + 1}</span>
                  <span style={{ color: line.c, whiteSpace: "pre" }}>{line.t}</span>
                  <span style={{ color: dark ? "#94a3b8" : "#475569", whiteSpace: "pre" }}>{line.r}</span>
                </div>
              ))}
            </div>
          </TiltCard>

          {/* Card: CTA */}
          <TiltCard style={{
            gridColumn: "span 6", borderRadius: 22, padding: "clamp(24px,3vw,40px)",
            background: dark ? "linear-gradient(135deg,rgba(99,102,241,0.18),rgba(139,92,246,0.1))" : "linear-gradient(135deg,rgba(99,102,241,0.1),rgba(139,92,246,0.05))",
            border: `1px solid ${T.borderAccent}`,
            display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
            textAlign: "center", position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 50%,${T.accent}18,transparent 65%)`, pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", margin: "0 auto 18px", animation: "breathe 3s ease-in-out infinite", boxShadow: `0 0 36px ${T.accentGlow}` }}>
                <div style={{ width: 32, height: 32 }}>{IC.infinity}</div>
              </div>
              <h3 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 10, background: dark ? "linear-gradient(135deg,#f1f5f9,#a5b4fc)" : "linear-gradient(135deg,#1e1b4b,#4338ca)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Start building today</h3>
              <p style={{ color: T.textSub, fontSize: 14, lineHeight: 1.65, maxWidth: 260, margin: "0 auto 24px" }}>Free forever for individuals. Pro plans for teams.</p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <BtnComp primary theme={T} onClick={() => scrollTo("library")} style={{ padding: "11px 24px" }}>
                  <div style={{ width: 14, height: 14 }}>{IC.bolt}</div> Free forever
                </BtnComp>
                <BtnComp theme={T} onClick={() => scrollTo("contact")} style={{ padding: "11px 24px" }}>Contact us</BtnComp>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* ══════════════ FEATURES ═════════════════════════════════════ */}
      <section id="features" style={{ padding: "clamp(60px,8vw,100px) clamp(16px,4vw,48px)", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel text="CAPABILITIES" theme={T} />
            <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 800, letterSpacing: "-0.04em", background: dark ? "linear-gradient(135deg,#f1f5f9,#64748b)" : "linear-gradient(135deg,#0f172a,#475569)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 14 }}>
              Every icon. Every style.
            </h2>
            <p style={{ color: T.textSub, fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>Built by designers for designers — with a developer API so powerful it'll change how you work.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,340px),1fr))", gap: 14 }}>
            {features.map((f, i) => (
              <div key={i} className="feature-card" style={{
                padding: "clamp(20px,2.5vw,28px)", borderRadius: 20,
                background: T.cardBg, border: `1px solid ${T.border}`,
                transition: "all 0.3s ease", backdropFilter: "blur(8px)",
                animation: `fadeUp 0.5s ease ${0.1 + i * 0.06}s both`,
                cursor: "default",
              }}>
                <IcBadge icon={f.icon} color={f.color} size={46} />
                <div style={{ marginTop: 16, color: T.text, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</div>
                <div style={{ color: T.textMuted, fontSize: 14, lineHeight: 1.65 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ ICON LIBRARY ══════════════════════════════════ */}
      <section id="library" style={{ padding: "clamp(60px,8vw,100px) clamp(16px,4vw,48px)", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <SectionLabel text="ICON LIBRARY" theme={T} />
            <h2 style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 800, letterSpacing: "-0.04em", color: T.text, marginBottom: 14 }}>Pick your perfect style</h2>
            <p style={{ color: T.textSub, fontSize: 15, maxWidth: 460, margin: "0 auto" }}>Hover icons to interact. Every style ships in one package.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,200px),1fr))", gap: 12, marginBottom: 48 }}>
            {[
              { label: "Outline", color: "#6366f1", count: "8,200+" },
              { label: "Filled", color: "#ec4899", count: "8,200+" },
              { label: "Duotone", color: "#f59e0b", count: "6,400+" },
              { label: "Bulk", color: "#10b981", count: "4,800+" },
              { label: "Broken", color: "#3b82f6", count: "3,200+" },
              { label: "Curved", color: "#a78bfa", count: "2,400+" },
            ].map((style, i) => (
              <div key={i} style={{
                padding: "20px", borderRadius: 18, textAlign: "center",
                background: dark ? `linear-gradient(135deg,${style.color}14,${style.color}06)` : `linear-gradient(135deg,${style.color}10,${style.color}04)`,
                border: `1px solid ${style.color}25`,
                transition: "all 0.3s ease", cursor: "pointer",
                animation: `fadeUp 0.5s ease ${0.1 + i * 0.07}s both`,
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = `${style.color}55`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = `${style.color}25`; }}>
                <div style={{ width: 32, height: 32, margin: "0 auto 10px", color: style.color }}>{IC.sparkles}</div>
                <div style={{ color: T.text, fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{style.label}</div>
                <div style={{ color: style.color, fontSize: 12, fontWeight: 600 }}>{style.count} icons</div>
              </div>
            ))}
          </div>

          <div style={{ background: T.cardBg, border: `1px solid ${T.border}`, borderRadius: 22, padding: "clamp(20px,3vw,36px)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <span style={{ color: T.text, fontWeight: 700, fontSize: 16 }}>All icons — hover to preview</span>
              <BtnComp primary theme={T} href="https://www.streamlinehq.com" style={{ padding: "9px 20px", fontSize: 13 }}>
                Browse full library <div style={{ width: 13, height: 13 }}>{IC.arrow}</div>
              </BtnComp>
            </div>
            <IconGridPreview theme={T} />
          </div>
        </div>
      </section>

      {/* ══════════════ DOCS ═════════════════════════════════════════ */}
      <section id="docs" style={{ padding: "clamp(60px,8vw,100px) clamp(16px,4vw,48px)", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <SectionLabel text="DOCUMENTATION" theme={T} />
            <h2 style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 800, letterSpacing: "-0.04em", color: T.text, marginBottom: 14 }}>Everything you need to ship</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%,340px),1fr))", gap: 14 }}>
            {[
              { icon: IC.bolt, color: "#6366f1", title: "Quick Start", desc: "Get up and running in under 2 minutes with our CLI or CDN snippet.", badge: "5 min read", href: "https://www.streamlinehq.com" },
              { icon: IC.book, color: "#3b82f6", title: "API Reference", desc: "Complete reference for all props, utilities, and configuration options.", badge: "Reference", href: "https://www.streamlinehq.com" },
              { icon: IC.code, color: "#10b981", title: "React Guide", desc: "Integrate Streamline icons in React apps with tree-shaking and TypeScript.", badge: "Tutorial", href: "https://www.streamlinehq.com" },
              { icon: IC.feather, color: "#f59e0b", title: "Figma Plugin", desc: "Drag icons directly into Figma. Export as SVG, PNG, or Lottie in one click.", badge: "Design", href: "https://www.streamlinehq.com" },
              { icon: IC.cpu, color: "#a78bfa", title: "AI Search API", desc: "Use our semantic search endpoint to find icons by meaning, not keywords.", badge: "Advanced", href: "https://www.streamlinehq.com" },
              { icon: IC.layers, color: "#ec4899", title: "Customization", desc: "Swap strokes, fills, colors, and sizes programmatically via CSS variables.", badge: "Guide", href: "https://www.streamlinehq.com" },
            ].map((doc, i) => (
              <a key={i} href={doc.href} target="_blank" rel="noreferrer" className="doc-item" style={{
                display: "flex", alignItems: "flex-start", gap: 16, padding: "clamp(16px,2vw,22px)", borderRadius: 18,
                background: T.cardBg, border: `1px solid ${T.border}`,
                textDecoration: "none", transition: "all 0.25s ease",
                animation: `fadeUp 0.5s ease ${0.1 + i * 0.07}s both`,
              }}>
                <IcBadge icon={doc.icon} color={doc.color} size={42} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                    <span style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>{doc.title}</span>
                    <span style={{ padding: "2px 8px", borderRadius: 99, background: `${doc.color}14`, color: doc.color, fontSize: 11, fontWeight: 600 }}>{doc.badge}</span>
                  </div>
                  <div style={{ color: T.textMuted, fontSize: 13, lineHeight: 1.6 }}>{doc.desc}</div>
                </div>
                <div style={{ width: 14, height: 14, color: T.textMuted, flexShrink: 0, marginTop: 4 }}>{IC.arrow}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ ABOUT ════════════════════════════════════════ */}
      <section id="about" style={{ padding: "clamp(60px,8vw,100px) clamp(16px,4vw,48px)", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,500px),1fr))", gap: "clamp(32px,5vw,64px)", alignItems: "center", marginBottom: 72 }}>
            <div>
              <SectionLabel text="ABOUT US" theme={T} />
              <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, letterSpacing: "-0.04em", color: T.text, lineHeight: 1.1, marginBottom: 20 }}>
                Built by designers,<br />
                <em style={{ fontFamily: "'Playfair Display',serif", fontStyle: "italic", background: "linear-gradient(135deg,#818cf8,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>for everyone.</em>
              </h2>
              <p style={{ color: T.textSub, fontSize: "clamp(14px,1.6vw,16px)", lineHeight: 1.8, marginBottom: 16 }}>
                Streamline was born in 2015 from a single frustration: every icon library forced you to compromise on style, quality, or coverage. We set out to fix that — permanently.
              </p>
              <p style={{ color: T.textSub, fontSize: "clamp(14px,1.6vw,16px)", lineHeight: 1.8, marginBottom: 28 }}>
                Today, we're a team of 24 designers and engineers spread across San Francisco, London, and Singapore. Every single icon is reviewed by at least three designers before shipping.
              </p>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                {[
                  { val: "2015", label: "Founded" },
                  { val: "24", label: "Team members" },
                  { val: "180+", label: "Countries" },
                ].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontSize: "clamp(26px,3.5vw,36px)", fontWeight: 800, color: T.accent, letterSpacing: "-0.04em" }}>{s.val}</div>
                    <div style={{ color: T.textMuted, fontSize: 13, fontWeight: 500 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {teamMembers.map((m, i) => (
                <div key={i} style={{
                  padding: "clamp(16px,2vw,22px)", borderRadius: 20,
                  background: dark ? `linear-gradient(135deg,${m.color}12,${m.color}05)` : `linear-gradient(135deg,${m.color}08,${m.color}03)`,
                  border: `1px solid ${m.color}22`,
                  transition: "all 0.3s ease", cursor: "default",
                  animation: `fadeUp 0.5s ease ${0.1 + i * 0.1}s both`,
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = `${m.color}44`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = `${m.color}22`; }}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>{m.emoji}</div>
                  <div style={{ color: T.text, fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{m.name}</div>
                  <div style={{ color: m.color, fontSize: 12, fontWeight: 600, marginBottom: 8 }}>{m.role}</div>
                  <div style={{ color: T.textMuted, fontSize: 12, lineHeight: 1.6 }}>{m.bio}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,220px),1fr))", gap: 12 }}>
            {[
              { icon: IC.eye, color: "#6366f1", title: "Obsessive Quality", desc: "Triple-reviewed by designers before any icon ships." },
              { icon: IC.heart, color: "#ec4899", title: "Community First", desc: "Shaped by 50,000+ developers who use it daily." },
              { icon: IC.infinity, color: "#10b981", title: "Always Improving", desc: "New icons and styles released every single week." },
              { icon: IC.lock, color: "#f59e0b", title: "Privacy by Design", desc: "No tracking, no telemetry, no compromises." },
            ].map((v, i) => (
              <div key={i} style={{
                padding: "clamp(16px,2vw,22px)", borderRadius: 18,
                background: T.cardBg, border: `1px solid ${T.border}`,
                textAlign: "center", transition: "all 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${v.color}44`; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: `${v.color}14`, border: `1px solid ${v.color}28`, display: "flex", alignItems: "center", justifyContent: "center", color: v.color, margin: "0 auto 14px" }}>
                  <div style={{ width: 20, height: 20 }}>{v.icon}</div>
                </div>
                <div style={{ color: T.text, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{v.title}</div>
                <div style={{ color: T.textMuted, fontSize: 13, lineHeight: 1.6 }}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CONTACT ══════════════════════════════════════ */}
      <section id="contact" style={{ padding: "clamp(60px,8vw,100px) clamp(16px,4vw,48px)", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <SectionLabel text="CONTACT US" theme={T} />
            <h2 style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 800, letterSpacing: "-0.04em", color: T.text, marginBottom: 14 }}>Let's build something together</h2>
            <p style={{ color: T.textSub, fontSize: 15, maxWidth: 420, margin: "0 auto" }}>Have a question, feature request, or partnership inquiry? We respond within 24 hours.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: 24 }}>
            {/* Contact Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: IC.mail, color: "#6366f1", label: "Email us", val: "hello@streamlinehq.com", href: "mailto:hello@streamlinehq.com" },
                { icon: IC.phone, color: "#10b981", label: "Call us", val: "+1 (415) 555-0192", href: "tel:+14155550192" },
                { icon: IC.mappin, color: "#f59e0b", label: "HQ", val: "584 Castro St, San Francisco, CA", href: "#" },
              ].map((c, i) => (
                <a key={i} href={c.href} style={{
                  display: "flex", alignItems: "center", gap: 16, padding: "clamp(14px,2vw,20px)", borderRadius: 18,
                  background: T.cardBg, border: `1px solid ${T.border}`,
                  textDecoration: "none", transition: "all 0.25s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${c.color}44`; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = "translateX(0)"; }}>
                  <IcBadge icon={c.icon} color={c.color} size={42} />
                  <div>
                    <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 3 }}>{c.label}</div>
                    <div style={{ color: T.text, fontWeight: 600, fontSize: 14 }}>{c.val}</div>
                  </div>
                </a>
              ))}

              <div style={{ padding: "clamp(14px,2vw,20px)", borderRadius: 18, background: T.cardBg, border: `1px solid ${T.border}` }}>
                <div style={{ color: T.textMuted, fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Follow us</div>
                <div style={{ display: "flex", gap: 10 }}>
                  {[
                    { icon: IC.github, href: "https://github.com/streamlinehq", color: "#94a3b8" },
                    { icon: IC.twitter, href: "https://twitter.com/streamlinehq", color: "#1da1f2" },
                    { icon: IC.linkedin, href: "https://linkedin.com/company/streamlinehq", color: "#0a66c2" },
                  ].map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noreferrer" className="social-btn" style={{
                      width: 40, height: 40, borderRadius: 10, border: `1px solid ${T.border}`,
                      background: T.surface, display: "flex", alignItems: "center", justifyContent: "center",
                      color: T.textMuted, textDecoration: "none", transition: "all 0.2s",
                    }}>
                      <div style={{ width: 17, height: 17 }}>{s.icon}</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ padding: "clamp(20px,3vw,32px)", borderRadius: 22, background: T.cardBg, border: `1px solid ${T.border}` }}>
              {submitted ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 16, textAlign: "center", padding: "32px 0" }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#10b981", animation: "scaleIn 0.4s ease" }}>
                    <div style={{ width: 28, height: 28 }}>{IC.check}</div>
                  </div>
                  <div style={{ color: T.text, fontWeight: 700, fontSize: 18 }}>Message sent!</div>
                  <div style={{ color: T.textMuted, fontSize: 14 }}>We'll get back to you within 24 hours.</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ color: T.text, fontWeight: 700, fontSize: 17, marginBottom: 4 }}>Send a message</div>
                  {[
                    { key: "name", label: "Your name", type: "text", placeholder: "Jane Doe" },
                    { key: "email", label: "Email address", type: "email", placeholder: "jane@company.com" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label style={{ display: "block", color: T.textSub, fontSize: 12, fontWeight: 600, marginBottom: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>{field.label}</label>
                      <input type={field.type} placeholder={field.placeholder} value={contactForm[field.key]}
                        onChange={e => setContactForm(p => ({ ...p, [field.key]: e.target.value }))} required className="input-field"
                        style={{ width: "100%", padding: "11px 14px", borderRadius: 12, border: `1px solid ${T.inputBorder}`, background: T.inputBg, color: T.text, fontSize: 14, fontFamily: "'DM Sans',sans-serif", transition: "all 0.2s" }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: "block", color: T.textSub, fontSize: 12, fontWeight: 600, marginBottom: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>Message</label>
                    <textarea placeholder="How can we help?" value={contactForm.message}
                      onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))} required rows={4} className="input-field"
                      style={{ width: "100%", padding: "11px 14px", borderRadius: 12, border: `1px solid ${T.inputBorder}`, background: T.inputBg, color: T.text, fontSize: 14, fontFamily: "'DM Sans',sans-serif", resize: "vertical", transition: "all 0.2s" }} />
                  </div>
                  <BtnComp primary theme={T} onClick={handleSubmit} style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15 }}>
                    <div style={{ width: 16, height: 16 }}>{IC.send}</div> Send message
                  </BtnComp>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ═══════════════════════════════════════ */}
      <footer style={{ borderTop: `1px solid ${T.border}`, position: "relative", zIndex: 2, background: dark ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.5)", backdropFilter: "blur(10px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "clamp(40px,5vw,64px) clamp(16px,4vw,48px) clamp(24px,3vw,36px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", gap: "clamp(32px,4vw,48px)", marginBottom: 48 }}>
            {/* Brand */}
            <div>
              <button onClick={() => scrollTo("home")} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0, marginBottom: 14 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                  <div style={{ width: 15, height: 15 }}>{IC.sparkles}</div>
                </div>
                <span style={{ fontWeight: 800, fontSize: 16, letterSpacing: "-0.03em", color: T.text }}>stream<span style={{ color: T.accent }}>line</span></span>
              </button>
              <p style={{ color: T.textMuted, fontSize: 13, lineHeight: 1.7, maxWidth: 220, marginBottom: 16 }}>The world's finest icon library for designers and developers.</p>
              <div style={{ display: "flex", gap: 8 }}>
                {[
                  { icon: IC.github, href: "https://github.com/streamlinehq" },
                  { icon: IC.twitter, href: "https://twitter.com/streamlinehq" },
                  { icon: IC.linkedin, href: "https://linkedin.com/company/streamlinehq" },
                ].map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="social-btn" style={{
                    width: 34, height: 34, borderRadius: 8, border: `1px solid ${T.border}`,
                    background: T.surface, display: "flex", alignItems: "center", justifyContent: "center",
                    color: T.textMuted, textDecoration: "none", transition: "all 0.2s",
                  }}>
                    <div style={{ width: 15, height: 15 }}>{s.icon}</div>
                  </a>
                ))}
              </div>
            </div>

            {/* Product */}
            <div>
              <div style={{ color: T.text, fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>Product</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { label: "Icon Library", action: () => scrollTo("library") },
                  { label: "Figma Plugin", href: "https://www.figma.com/community" },
                  { label: "React Package", href: "https://npmjs.com" },
                  { label: "API", action: () => scrollTo("docs") },
                  { label: "Changelog", href: "#" },
                ].map((l, i) => (
                  l.href
                    ? <a key={i} href={l.href} target="_blank" rel="noreferrer" style={{ color: T.textMuted, fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                        onMouseEnter={e => e.target.style.color = T.accentHover}
                        onMouseLeave={e => e.target.style.color = T.textMuted}>{l.label}</a>
                    : <button key={i} onClick={l.action} style={{ background: "none", border: "none", cursor: "pointer", color: T.textMuted, fontSize: 14, textAlign: "left", padding: 0, transition: "color 0.2s", fontFamily: "'DM Sans',sans-serif" }}
                        onMouseEnter={e => e.target.style.color = T.accentHover}
                        onMouseLeave={e => e.target.style.color = T.textMuted}>{l.label}</button>
                ))}
              </div>
            </div>

            {/* Docs */}
            <div>
              <div style={{ color: T.text, fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>Docs</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { label: "Getting Started", action: () => scrollTo("docs") },
                  { label: "API Reference", action: () => scrollTo("docs") },
                  { label: "React Guide", href: "https://www.streamlinehq.com" },
                  { label: "Figma Guide", href: "https://www.streamlinehq.com" },
                  { label: "Examples", href: "https://www.streamlinehq.com" },
                ].map((l, i) => (
                  l.href
                    ? <a key={i} href={l.href} target="_blank" rel="noreferrer" style={{ color: T.textMuted, fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                        onMouseEnter={e => e.target.style.color = T.accentHover}
                        onMouseLeave={e => e.target.style.color = T.textMuted}>{l.label}</a>
                    : <button key={i} onClick={l.action} style={{ background: "none", border: "none", cursor: "pointer", color: T.textMuted, fontSize: 14, textAlign: "left", padding: 0, transition: "color 0.2s", fontFamily: "'DM Sans',sans-serif" }}
                        onMouseEnter={e => e.target.style.color = T.accentHover}
                        onMouseLeave={e => e.target.style.color = T.textMuted}>{l.label}</button>
                ))}
              </div>
            </div>

            {/* Company */}
            <div>
              <div style={{ color: T.text, fontWeight: 700, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 16 }}>Company</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { label: "About", action: () => scrollTo("about") },
                  { label: "Blog", href: "#" },
                  { label: "Careers", href: "#" },
                  { label: "Contact", action: () => scrollTo("contact") },
                  { label: "Press Kit", href: "#" },
                ].map((l, i) => (
                  l.href
                    ? <a key={i} href={l.href} style={{ color: T.textMuted, fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                        onMouseEnter={e => e.target.style.color = T.accentHover}
                        onMouseLeave={e => e.target.style.color = T.textMuted}>{l.label}</a>
                    : <button key={i} onClick={l.action} style={{ background: "none", border: "none", cursor: "pointer", color: T.textMuted, fontSize: 14, textAlign: "left", padding: 0, transition: "color 0.2s", fontFamily: "'DM Sans',sans-serif" }}
                        onMouseEnter={e => e.target.style.color = T.accentHover}
                        onMouseLeave={e => e.target.style.color = T.textMuted}>{l.label}</button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <span style={{ color: T.textMuted, fontSize: 13 }}>© 2025 Streamline HQ, Inc. All rights reserved.</span>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"].map(l => (
                <a key={l} href="#" style={{ color: T.textMuted, fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = T.accentHover}
                  onMouseLeave={e => e.target.style.color = T.textMuted}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Responsive CSS overrides */}
      <style>{`
        @media(max-width:900px){
          .desktop-nav{display:none!important}
          .desktop-ctas{display:none!important}
          .hamburger{display:flex!important}
        }
        @media(max-width:600px){
          [style*="gridColumn: span 8"]{grid-column:1/-1!important}
          [style*="gridColumn: span 6"]{grid-column:1/-1!important}
          [style*="gridColumn: span 4"]{grid-column:1/-1!important}
          [style*="gridColumn: span 12"]{grid-column:1/-1!important}
        }
      `}</style>
    </div>
  );
}
