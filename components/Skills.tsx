"use client";
import { useState } from "react";

const categories = {
  Frontend: [
    { name: "React / Next.js", level: 90 },
    { name: "TypeScript", level: 82 },
    { name: "HTML & CSS", level: 95 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Framer Motion", level: 75 },
  ],
  Design: [
    { name: "Figma", level: 88 },
    { name: "UI/UX Design", level: 80 },
    { name: "Responsive Design", level: 92 },
    { name: "Design Systems", level: 78 },
    { name: "Adobe XD", level: 70 },
  ],
  Tools: [
    { name: "Git / GitHub", level: 85 },
    { name: "VS Code", level: 95 },
    { name: "Node.js", level: 72 },
    { name: "REST APIs", level: 80 },
    { name: "Vercel / Netlify", level: 85 },
  ],
};

export default function Skills() {
  const [active, setActive] = useState<keyof typeof categories>("Frontend");

  return (
    <section
      id="skills"
      style={{
        padding: "8rem 2.5rem",
        background: "var(--bg2)",
        borderTop: "1px solid rgba(200,169,110,0.08)",
        borderBottom: "1px solid rgba(200,169,110,0.08)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "1rem",
            }}
          >
            What I Know
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              fontFamily: "Georgia, serif",
              color: "var(--text)",
            }}
          >
            Skills &amp; Expertise
          </h2>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0",
            marginBottom: "4rem",
            borderBottom: "1px solid rgba(200,169,110,0.15)",
          }}
        >
          {(Object.keys(categories) as (keyof typeof categories)[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "1rem 2rem",
                fontSize: "0.8rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: active === cat ? "var(--accent)" : "var(--muted)",
                borderBottom:
                  active === cat
                    ? "1px solid var(--accent)"
                    : "1px solid transparent",
                marginBottom: "-1px",
                transition: "all 0.3s ease",
                fontFamily: "Georgia, serif",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {categories[active].map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} delay={i * 0.1} />
          ))}
        </div>

        {/* Tools icons */}
        <div
          style={{
            marginTop: "5rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.25em",
              color: "var(--muted)",
              textTransform: "uppercase",
              marginBottom: "2rem",
            }}
          >
            Technologies I work with
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            {[
              "React", "Next.js", "TypeScript", "JavaScript",
              "Tailwind", "Figma", "Git", "Node.js", "CSS3", "HTML5",
            ].map((tech) => (
              <span
                key={tech}
                style={{
                  padding: "0.5rem 1.2rem",
                  border: "1px solid rgba(200,169,110,0.15)",
                  color: "var(--muted)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.1em",
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--accent)";
                  el.style.color = "var(--accent)";
                  el.style.background = "rgba(200,169,110,0.05)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(200,169,110,0.15)";
                  el.style.color = "var(--muted)";
                  el.style.background = "transparent";
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({
  skill,
  delay,
}: {
  skill: { name: string; level: number };
  delay: number;
}) {
  return (
    <div
      style={{
        padding: "1.5rem",
        border: "1px solid rgba(200,169,110,0.1)",
        background: "var(--bg)",
        transition: "border-color 0.3s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(200,169,110,0.3)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(200,169,110,0.1)";
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <span
          style={{
            fontSize: "0.88rem",
            color: "var(--text)",
            fontFamily: "Georgia, serif",
          }}
        >
          {skill.name}
        </span>
        <span
          style={{
            fontSize: "0.78rem",
            color: "var(--accent)",
            fontFamily: "Georgia, serif",
          }}
        >
          {skill.level}%
        </span>
      </div>
      <div
        style={{
          height: "2px",
          background: "rgba(255,255,255,0.06)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${skill.level}%`,
            background:
              "linear-gradient(to right, var(--accent), var(--accent2))",
            animation: `growBar 1s ease ${delay}s both`,
          }}
        />
      </div>
      <style>{`
        @keyframes growBar {
          from { width: 0%; }
        }
      `}</style>
    </div>
  );
}
