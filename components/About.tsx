"use client";

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "8rem 2.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "center",
        }}
        className="about-grid"
      >
        {/* Image side */}
        <div style={{ position: "relative" }}>
          {/* Decorative frame */}
          <div
            style={{
              position: "absolute",
              top: "-20px",
              left: "-20px",
              right: "20px",
              bottom: "20px",
              border: "1px solid rgba(200,169,110,0.2)",
              pointerEvents: "none",
            }}
          />
          {/* Photo placeholder */}
          <div
            style={{
              width: "100%",
              aspectRatio: "4/5",
              background: "var(--bg3)",
              border: "1px solid rgba(200,169,110,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "1rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Initials */}
            <span
              style={{
                fontSize: "5rem",
                color: "rgba(200,169,110,0.15)",
                fontFamily: "Georgia, serif",
                fontWeight: 700,
              }}
            >
              M
            </span>
            <p
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                color: "var(--muted)",
                textTransform: "uppercase",
              }}
            >
              Your photo here
            </p>

            {/* Corner accents */}
            {[
              { top: 0, left: 0 },
              { top: 0, right: 0 },
              { bottom: 0, left: 0 },
              { bottom: 0, right: 0 },
            ].map((pos, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: "20px",
                  height: "20px",
                  borderColor: "var(--accent)",
                  borderStyle: "solid",
                  borderWidth: pos.top !== undefined ? "1px 0 0 1px" : "0 1px 1px 0",
                  ...pos,
                }}
              />
            ))}
          </div>

          {/* Stats */}
          <div
            style={{
              position: "absolute",
              right: "-3rem",
              bottom: "2rem",
              background: "var(--bg2)",
              border: "1px solid rgba(200,169,110,0.15)",
              padding: "1.5rem",
              minWidth: "130px",
            }}
          >
            <p
              style={{
                fontSize: "2.5rem",
                color: "var(--accent)",
                fontFamily: "Georgia, serif",
                lineHeight: 1,
              }}
            >
              3+
            </p>
            <p
              style={{
                fontSize: "0.7rem",
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: "0.3rem",
              }}
            >
              Years of experience
            </p>
          </div>
        </div>

        {/* Text side */}
        <div>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "1.2rem",
            }}
          >
            About Me
          </p>

          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 400,
              fontFamily: "Georgia, serif",
              color: "var(--text)",
              lineHeight: 1.2,
              marginBottom: "2rem",
            }}
          >
            Passionate about creating
            <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
              {" "}meaningful{" "}
            </span>
            digital experiences
          </h2>

          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.9,
              marginBottom: "1.5rem",
              fontSize: "0.95rem",
            }}
          >
            I&apos;m a frontend developer and UI designer with a passion for
            building clean, performant, and visually stunning web applications.
            I believe that great design and great code go hand in hand.
          </p>

          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.9,
              marginBottom: "2.5rem",
              fontSize: "0.95rem",
            }}
          >
            When I&apos;m not coding, you&apos;ll find me exploring design trends,
            reading about emerging technologies, or working on personal creative
            projects.
          </p>

          {/* Info grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "2.5rem",
            }}
          >
            {[
              { label: "Name", value: "Madina" },
              { label: "Location", value: "Tashkent, UZ" },
              { label: "Available", value: "Freelance" },
              { label: "Languages", value: "UZ / RU / EN" },
            ].map((item) => (
              <div key={item.label}>
                <p
                  style={{
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    color: "var(--accent)",
                    textTransform: "uppercase",
                    marginBottom: "0.3rem",
                  }}
                >
                  {item.label}
                </p>
                <p style={{ color: "var(--text)", fontSize: "0.9rem" }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <a
            href="/resume.pdf"
            download
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.9rem 2rem",
              border: "1px solid var(--accent)",
              color: "var(--accent)",
              textDecoration: "none",
              fontSize: "0.78rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "var(--accent)";
              el.style.color = "#000";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "transparent";
              el.style.color = "var(--accent)";
            }}
          >
            ↓ Download CV
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 4rem !important; }
        }
      `}</style>
    </section>
  );
}
