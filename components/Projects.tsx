"use client";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web App",
    year: "2024",
    desc: "A full-featured e-commerce solution with modern UI, cart functionality, and seamless checkout experience.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Stripe"],
    color: "#c8a96e",
    link: "#",
  },
  {
    id: 2,
    title: "Design System",
    category: "UI/UX",
    year: "2024",
    desc: "A comprehensive design system with reusable components, tokens, and documentation for a SaaS product.",
    tech: ["Figma", "React", "Storybook"],
    color: "#8eb8c8",
    link: "#",
  },
  {
    id: 3,
    title: "Portfolio Website",
    category: "Web Design",
    year: "2023",
    desc: "A creative portfolio for a photographer featuring smooth animations and an immersive gallery experience.",
    tech: ["Next.js", "Framer Motion", "CSS3"],
    color: "#c88e8e",
    link: "#",
  },
  {
    id: 4,
    title: "Dashboard UI",
    category: "Web App",
    year: "2023",
    desc: "Analytics dashboard with real-time charts, data tables, and customizable widgets for business insights.",
    tech: ["React", "TypeScript", "Recharts"],
    color: "#8ec88e",
    link: "#",
  },
  {
    id: 5,
    title: "Mobile App UI",
    category: "UI/UX",
    year: "2023",
    desc: "Complete mobile app design with user flows, prototypes, and design handoff documentation.",
    tech: ["Figma", "Prototyping"],
    color: "#a88ec8",
    link: "#",
  },
  {
    id: 6,
    title: "Landing Page",
    category: "Web Design",
    year: "2022",
    desc: "High-conversion landing page for a SaaS startup with animated sections and optimized performance.",
    tech: ["HTML", "CSS", "JavaScript"],
    color: "#c8b88e",
    link: "#",
  },
];

const filters = ["All", "Web App", "UI/UX", "Web Design"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section
      id="projects"
      style={{
        padding: "8rem 2.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "4rem",
          flexWrap: "wrap",
          gap: "2rem",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "1rem",
            }}
          >
            My Work
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              fontFamily: "Georgia, serif",
              color: "var(--text)",
            }}
          >
            Selected Projects
          </h2>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              style={{
                background: active === f ? "var(--accent)" : "transparent",
                border: `1px solid ${active === f ? "var(--accent)" : "rgba(200,169,110,0.2)"}`,
                color: active === f ? "#000" : "var(--muted)",
                padding: "0.5rem 1.2rem",
                cursor: "pointer",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                fontFamily: "Georgia, serif",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.5px",
          background: "rgba(200,169,110,0.08)",
        }}
      >
        {filtered.map((project) => (
          <a
            key={project.id}
            href={project.link}
            onMouseEnter={() => setHovered(project.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "block",
              background: hovered === project.id ? "var(--bg2)" : "var(--bg)",
              padding: "2.5rem",
              textDecoration: "none",
              position: "relative",
              overflow: "hidden",
              transition: "background 0.3s ease",
              minHeight: "280px",
            }}
          >
            {/* Color accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: project.color,
                opacity: hovered === project.id ? 1 : 0,
                transition: "opacity 0.3s ease",
              }}
            />

            {/* Number */}
            <span
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "2rem",
                fontSize: "3rem",
                color: "rgba(255,255,255,0.04)",
                fontFamily: "Georgia, serif",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              {String(project.id).padStart(2, "0")}
            </span>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  color: project.color,
                  textTransform: "uppercase",
                  border: `1px solid ${project.color}30`,
                  padding: "0.3rem 0.8rem",
                }}
              >
                {project.category}
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--muted)",
                }}
              >
                {project.year}
              </span>
            </div>

            <h3
              style={{
                fontSize: "1.3rem",
                fontWeight: 400,
                fontFamily: "Georgia, serif",
                color: "var(--text)",
                marginBottom: "1rem",
                lineHeight: 1.3,
              }}
            >
              {project.title}
            </h3>

            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.85rem",
                lineHeight: 1.7,
                marginBottom: "1.5rem",
              }}
            >
              {project.desc}
            </p>

            {/* Tech tags */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: "0.65rem",
                    color: "var(--muted)",
                    letterSpacing: "0.1em",
                    padding: "0.2rem 0.6rem",
                    background: "rgba(255,255,255,0.04)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Arrow */}
            <div
              style={{
                position: "absolute",
                bottom: "2rem",
                right: "2rem",
                color: "var(--accent)",
                fontSize: "1.2rem",
                opacity: hovered === project.id ? 1 : 0,
                transform:
                  hovered === project.id ? "translate(0,0)" : "translate(-8px, 8px)",
                transition: "all 0.3s ease",
              }}
            >
              ↗
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
