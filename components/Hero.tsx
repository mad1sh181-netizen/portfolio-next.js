"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 2.5rem",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(200,169,110,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,169,110,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blob */}
      <div
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(200,169,110,0.08) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          pointerEvents: "none",
        }}
      />

      {/* Custom cursor dot */}
      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          width: "6px",
          height: "6px",
          background: "var(--accent)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%,-50%)",
          transition: "transform 0.1s ease",
        }}
      />

      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        {/* Eyebrow */}
        <p
          style={{
            fontSize: "0.78rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "2rem",
            opacity: 0,
            animation: "fadeUp 0.8s ease 0.2s forwards",
          }}
        >
          Frontend Developer &amp; UI Designer
        </p>

        {/* Name */}
        <h1
          style={{
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            fontWeight: 400,
            lineHeight: 1,
            color: "var(--text)",
            marginBottom: "1.5rem",
            fontFamily: "Georgia, serif",
            opacity: 0,
            animation: "fadeUp 0.9s ease 0.4s forwards",
          }}
        >
          Madina
        </h1>

        {/* Decorative line */}
        <div
          style={{
            width: "1px",
            height: "80px",
            background:
              "linear-gradient(to bottom, var(--accent), transparent)",
            margin: "0 auto 2rem",
            opacity: 0,
            animation: "fadeUp 0.8s ease 0.6s forwards",
          }}
        />

        {/* Subtitle */}
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: "var(--muted)",
            maxWidth: "480px",
            margin: "0 auto 3rem",
            lineHeight: 1.8,
            fontStyle: "italic",
            opacity: 0,
            animation: "fadeUp 0.8s ease 0.7s forwards",
          }}
        >
          Crafting beautiful digital experiences with clean code and thoughtful design.
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            justifyContent: "center",
            flexWrap: "wrap",
            opacity: 0,
            animation: "fadeUp 0.8s ease 0.9s forwards",
          }}
        >
          <a
            href="#projects"
            style={{
              padding: "0.9rem 2.5rem",
              border: "1px solid var(--accent)",
              color: "#000",
              background: "var(--accent)",
              textDecoration: "none",
              fontSize: "0.8rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              transition: "all 0.3s ease",
              fontFamily: "Georgia, serif",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "transparent";
              el.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--accent)";
              el.style.color = "#000";
            }}
          >
            View Work
          </a>
          <a
            href="#contact"
            style={{
              padding: "0.9rem 2.5rem",
              border: "1px solid rgba(200,169,110,0.3)",
              color: "var(--muted)",
              background: "transparent",
              textDecoration: "none",
              fontSize: "0.8rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              transition: "all 0.3s ease",
              fontFamily: "Georgia, serif",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--accent)";
              el.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(200,169,110,0.3)";
              el.style.color = "var(--muted)";
            }}
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          opacity: 0,
          animation: "fadeUp 0.8s ease 1.2s forwards",
        }}
      >
        <span
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.25em",
            color: "var(--muted)",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "50px",
            background:
              "linear-gradient(to bottom, var(--muted), transparent)",
            animation: "pulse 2s ease infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
