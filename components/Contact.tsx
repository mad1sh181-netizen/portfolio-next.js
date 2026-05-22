"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      style={{
        padding: "8rem 2.5rem",
        background: "var(--bg2)",
        borderTop: "1px solid rgba(200,169,110,0.08)",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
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
            Get In Touch
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              fontFamily: "Georgia, serif",
              color: "var(--text)",
              marginBottom: "1.5rem",
            }}
          >
            Let&apos;s Work Together
          </h2>
          <p
            style={{
              color: "var(--muted)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.8,
              fontSize: "0.95rem",
            }}
          >
            Have a project in mind? I&apos;d love to hear about it. Send me a message
            and let&apos;s create something amazing together.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "5rem",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: Contact info */}
          <div>
            <p
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "2rem",
              }}
            >
              Contact Info
            </p>

            {[
              {
                label: "Email",
                value: "madina@example.com",
                icon: "✉",
              },
              {
                label: "Location",
                value: "Tashkent, Uzbekistan",
                icon: "◎",
              },
              {
                label: "Availability",
                value: "Open to work",
                icon: "○",
              },
            ].map((item) => (
              <div key={item.label} style={{ marginBottom: "2rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "0.4rem",
                  }}
                >
                  <span style={{ color: "var(--accent)", fontSize: "0.9rem" }}>
                    {item.icon}
                  </span>
                  <span
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                <p style={{ color: "var(--text)", fontSize: "0.9rem", paddingLeft: "1.65rem" }}>
                  {item.value}
                </p>
              </div>
            ))}

            {/* Social links */}
            <div style={{ marginTop: "3rem" }}>
              <p
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  marginBottom: "1.2rem",
                }}
              >
                Social
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {["GitHub", "LinkedIn", "Telegram", "Instagram"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    style={{
                      color: "var(--muted)",
                      textDecoration: "none",
                      fontSize: "0.85rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        "var(--muted)")
                    }
                  >
                    <span style={{ color: "var(--accent)", fontSize: "0.6rem" }}>→</span>
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit}>
            {sent ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "4rem 2rem",
                  border: "1px solid rgba(200,169,110,0.2)",
                }}
              >
                <div
                  style={{
                    fontSize: "2rem",
                    color: "var(--accent)",
                    marginBottom: "1rem",
                  }}
                >
                  ✓
                </div>
                <h3
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "1.5rem",
                    fontWeight: 400,
                    color: "var(--text)",
                    marginBottom: "0.75rem",
                  }}
                >
                  Message Sent!
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  style={{
                    marginTop: "2rem",
                    background: "none",
                    border: "1px solid rgba(200,169,110,0.3)",
                    color: "var(--muted)",
                    padding: "0.7rem 1.5rem",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontFamily: "Georgia, serif",
                  }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {[
                  { key: "name", label: "Your Name", type: "text" },
                  { key: "email", label: "Email Address", type: "email" },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.68rem",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "var(--accent)",
                        marginBottom: "0.6rem",
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, [field.key]: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        background: "var(--bg)",
                        border: "1px solid rgba(200,169,110,0.15)",
                        color: "var(--text)",
                        padding: "1rem",
                        fontSize: "0.9rem",
                        outline: "none",
                        transition: "border-color 0.3s",
                        fontFamily: "Georgia, serif",
                      }}
                      onFocus={(e) =>
                        ((e.target as HTMLInputElement).style.borderColor =
                          "var(--accent)")
                      }
                      onBlur={(e) =>
                        ((e.target as HTMLInputElement).style.borderColor =
                          "rgba(200,169,110,0.15)")
                      }
                    />
                  </div>
                ))}

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.68rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      marginBottom: "0.6rem",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      background: "var(--bg)",
                      border: "1px solid rgba(200,169,110,0.15)",
                      color: "var(--text)",
                      padding: "1rem",
                      fontSize: "0.9rem",
                      outline: "none",
                      resize: "vertical",
                      transition: "border-color 0.3s",
                      fontFamily: "Georgia, serif",
                    }}
                    onFocus={(e) =>
                      ((e.target as HTMLTextAreaElement).style.borderColor =
                        "var(--accent)")
                    }
                    onBlur={(e) =>
                      ((e.target as HTMLTextAreaElement).style.borderColor =
                        "rgba(200,169,110,0.15)")
                    }
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: loading ? "rgba(200,169,110,0.5)" : "var(--accent)",
                    border: "none",
                    color: "#000",
                    padding: "1rem 2.5rem",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontSize: "0.8rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    transition: "all 0.3s ease",
                    fontFamily: "Georgia, serif",
                    alignSelf: "flex-start",
                  }}
                >
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
