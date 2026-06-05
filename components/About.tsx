"use client";

import Image from "next/image";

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
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* O'z rasmingizni yuklash qatori */}
            <Image 
              src="/madina.jpg" // public/ papkasidagi rasmingiz nomi va formati (masalan: /madina.png)
              alt="Madina"
              fill
              style={{ objectFit: "cover" }}
              priority
            />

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
                  zIndex: 2, // Chiziqlar rasm ustida chiroyli ko'rinishi uchun
                }}
              />
            ))}
          </div>

          {/* Ish tajribasi (Stats) */}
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
              Yillik tajriba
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
            Men haqimda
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
            Qryativ va samarali
            <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
              {" "}raqamli loyihalar{" "}
            </span>
            yaratishga intilaman
          </h2>

          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.9,
              marginBottom: "1.5rem",
              fontSize: "0.95rem",
            }}
          >
            Men frontend dasturchi va UI dizayneriman. Toza, tez ishlaydigan va vizual jihatdan mukammal veb-ilovalarni yarataman. Mening fikrimcha, ajoyib dizayn va sifatli kod har doim birga bo'lishi kerak.
          </p>

          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.9,
              marginBottom: "2.5rem",
              fontSize: "0.95rem",
            }}
          >
            Bo'sh vaqtlarimda dizayn trendlarini kuzataman, yangi texnologiyalarni o'rganaman va shaxsiy kreativ loyihalarim ustida ishlayman.
          </p>

          {/* Ma'lumotlar jadvali (Info grid) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "2.5rem",
            }}
          >
            {[
              { label: "Ism", value: "Madina" },
              { label: "Manzil", value: "Toshkent, O'zb" },
              { label: "Status", value: "Freelance / Bandlikka ochiq" },
              { label: "Tillar", value: "UZ / RU / EN" },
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

          {/* CV yuklab olish tugmasi */}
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
            ↓ CV YUKLAB OLISH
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