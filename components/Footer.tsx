"use client";
export default function Footer() {
  return (
    <footer
      style={{
        padding: "3rem 2.5rem",
        borderTop: "1px solid rgba(200,169,110,0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1rem",
        background: "var(--bg)",
      }}
    >
      <div>
        <span
          style={{
            fontSize: "1.2rem",
            color: "var(--accent)",
            fontFamily: "Georgia, serif",
            fontWeight: 700,
          }}
        >
          M.
        </span>
        <p
          style={{
            fontSize: "0.75rem",
            color: "var(--muted)",
            marginTop: "0.3rem",
            letterSpacing: "0.05em",
          }}
        >
          Frontend Developer &amp; UI Designer
        </p>
      </div>

      <p
        style={{
          fontSize: "0.75rem",
          color: "var(--muted)",
          letterSpacing: "0.05em",
        }}
      >
        © {new Date().getFullYear()} Madina. All rights reserved.
      </p>

      <div style={{ display: "flex", gap: "1.5rem" }}>
        {["GitHub", "LinkedIn", "Telegram"].map((s) => (
          <a
            key={s}
            href="#"
            style={{
              color: "var(--muted)",
              textDecoration: "none",
              fontSize: "0.78rem",
              letterSpacing: "0.1em",
              transition: "color 0.3s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
            }
          >
            {s}
          </a>
        ))}
      </div>
    </footer>
  );
}
