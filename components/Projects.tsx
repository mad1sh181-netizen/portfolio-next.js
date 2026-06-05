"use client";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Onlayn Ma'ruzalar va Kurslar Platformasi",
    category: "Veb Ilova",
    year: "2024",
    desc: "Foydalanuvchilar uchun turli sohalarda interaktiv onlayn darslar, ma'ruzalar va o'quv kurslarini taqdim etuvchi zamonaviy ta'lim platformasi.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Netlify"],
    color: "#c8a96e",
    link: "https://loquacious-souffle-fb6afe.netlify.app/",
  },
  {
    id: 2,
    title: "Kreativ UI Komponentlar To'plami",
    category: "UI/UX",
    year: "2024",
    desc: "Veb-saytlar va interfeyslar uchun maxsus tayyorlangan, foydalanuvchi tajribasini yaxshilovchi chiroyli va interaktiv komponentlar dizayni.",
    tech: ["HTML", "CSS3", "JavaScript", "Netlify"],
    color: "#8eb8c8",
    link: "https://prismatic-gelato-ae94b3.netlify.app/",
  },
  {
    id: 3,
    title: "Biznes Landing Sahifasi",
    category: "Veb Dizayn",
    year: "2024",
    desc: "Zamonaviy startaplar va xizmat ko'rsatish turlari uchun yuqori konversiyali, animatsiyalarga boy va moslashuvchan korporativ veb-sahifa.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Netlify"],
    color: "#c88e8e",
    link: "https://iridescent-paprenjak-834be2.netlify.app/",
  },
  {
    id: 4,
    title: "Restoran va Kafe Sayti",
    category: "Veb Dizayn",
    year: "2023",
    desc: "Mijozlar uchun taomlar menyusi, interaktiv buyurtma berish tizimi va restoran muhitini ko'rsatuvchi vizual mukammal veb-sayt.",
    tech: ["HTML", "Tailwind CSS", "JavaScript", "Netlify"],
    color: "#8ec88e",
    link: "https://sweet-ganache-905420.netlify.app/",
  },
  {
    id: 5,
    title: "Kreativ Portfolio va Galereya",
    category: "Veb Dizayn",
    year: "2024",
    desc: "Fotograflar, dizaynerlar yoki mualliflar uchun o'z ijodiy ishlarini chiroyli ramkalar va silliq o'tish effektlari bilan taqdim etuvchi sahifa.",
    tech: ["Next.js", "CSS Modules", "Netlify"],
    color: "#a88ec8",
    link: "https://grand-parfait-cb071d.netlify.app/",
  },
  {
    id: 6,
    title: "Interaktiv Boshqaruv Paneli (Dashboard)",
    category: "Veb Ilova",
    year: "2023",
    desc: "Analitika, real vaqtdagi grafiklar, ma'lumotlar jadvallari va widgetlar orqali biznes nada'jalarini kuzatish imkonini beruvchi boshqaruv tizimi.",
    tech: ["React", "Recharts", "TypeScript", "Netlify"],
    color: "#c8b88e",
    link: "https://thriving-malasada-450df4.netlify.app/",
  },
  {
    id: 7,
    title: "Mahsulotlar va Xizmatlar Katalogi",
    category: "Veb Ilova",
    year: "2024",
    desc: "Keng qamrovli qidiruv tizimi, qulay filtrlar va mahsulotlarning batafsil tavsiflariga ega bo'lgan interaktiv katalog platformasi.",
    tech: ["React", "Context API", "Tailwind", "Netlify"],
    color: "#c8a96e",
    link: "https://sprightly-daffodil-8fab94.netlify.app/",
  },
  {
    id: 8,
    title: "Zamonaviy IT-Kompaniya Sayti",
    category: "Veb Dizayn",
    year: "2023",
    desc: "Dasturlash va raqamli xizmatlar ko'rsatuvchi jamoalar uchun xizmatlar ro'yxati, jamoa a'zolari va aloqa formalarini o'z ichiga olgan veb-resurs.",
    tech: ["React", "Vanilla CSS", "Netlify"],
    color: "#8eb8c8",
    link: "https://astounding-alfajores-be238e.netlify.app/",
  },
  {
    id: 9,
    title: "Brend Taqdimot Sahifasi",
    category: "UI/UX",
    year: "2024",
    desc: "Yangi brend yoki mahsulot uchun minimalistik va estetika jihatdan mukammal ishlangan, foydalanuvchini jalb qiluvchi taqdimot interfeysi.",
    tech: ["HTML", "Advanced CSS", "JavaScript", "Netlify"],
    color: "#c88e8e",
    link: "https://jazzy-otter-dcb2f8.netlify.app/",
  },
  {
    id: 10,
    title: "Interaktiv Elektron Lug'at",
    category: "Veb Ilova",
    year: "2024",
    desc: "So'zlarni tezkor qidirish, transkripsiya, ma'nolar va talaffuzni tekshirish imkonini beruvchi qulay va zamonaviy lug'at ilovasi.",
    tech: ["React", "REST API", "Tailwind CSS", "Vercel"],
    color: "#8ec88e",
    link: "https://lugat-nu-six.vercel.app/",
  },
  {
    id: 11,
    title: "Real Vaqtdagi Ob-Havo Jadvali",
    category: "Veb Ilova",
    year: "2024",
    desc: "Dunyo shaharlaridagi ob-havo ma'lumotlarini aniq vaqt rejimida ko'rsatuvchi, vizual grafiklar va haftalik prognozlarga ega veb-ilova.",
    tech: ["React", "Weather API", "CSS3", "Vercel"],
    color: "#a88ec8",
    link: "https://real-ob-h-jadvali.vercel.app/",
  },
  {
    id: 12,
    title: "Aqlli Vazifalar Boshqaruvi (To-Do)",
    category: "Veb Ilova",
    year: "2024",
    desc: "Kunlik reja va vazifalarni tartiblash, statuslarni o'zgartirish hamda ma'lumotlarni saqlab qolish xususiyatiga ega samarali To-Do ilovasi.",
    tech: ["React", "LocalStorage", "Tailwind CSS", "Vercel"],
    color: "#c8b88e",
    link: "https://to-do-one-gray.vercel.app/",
  },
  {
    id: 13,
    title: "Postlar va Blog Ilovasi (Post App)",
    category: "Veb Ilova",
    year: "2024",
    desc: "Foydalanuvchilar yangi postlar yaratishi, tahrirlashi va fikr qoldirishi mumkin bo'lgan dinamik va tezkor blog interfeysi.",
    tech: ["React", "State Management", "Bootstrap", "Vercel"],
    color: "#c8a96e",
    link: "https://post-app-liard-one.vercel.app/",
  },
];

const filters = ["Barchasi", "Veb Ilova", "UI/UX", "Veb Dizayn"];

export default function Projects() {
  const [active, setActive] = useState("Barchasi");
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered =
    active === "Barchasi" 
      ? projects 
      : projects.filter((p) => p.category === active);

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
            Mening Ishlarim
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              fontFamily: "Georgia, serif",
              color: "var(--text)",
            }}
          >
            Saralangan Loyihalar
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
            target="_blank"
            rel="noopener noreferrer"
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