"use client"

import { Box, Typography } from "@mui/material"
import { Section, ImageCarousel, Tag, MonoLabel } from "./ui"

const achievements = [
  {
    code: "EVT-001",
    year: "2025",
    level: "National finals",
    title: "National competitor — Industry 4.0",
    subtitle: "StarTech Day 2025 · WorldSkills Belgium",
    description:
      "Selected for the national finals at StarTech Day 2025 after a successful pre-selection. During this intensive 3-day competition, I programmed Siemens PLCs, developed HMI interfaces and managed industrial networks under strict time constraints. A real test of my technical skills and my ability to perform under pressure, which reinforced my passion for industrial automation.",
    images: ["/images/events/worldskills.jpg"],
    tags: ["Siemens PLC", "HMI", "Pneumatics", "Industrial network", "CIROS", "MES4"],
  },
  {
    code: "EVT-002",
    year: "2025",
    level: "Hackathon",
    title: "AI4GOOD Hackathon — Clarity",
    subtitle: "Microsoft Innovation Center (MIC) · Wallonia",
    description:
      "Hackathon at the Microsoft Innovation Center in Wallonia, focused on AI for good. My team built Clarity, an AI revision assistant for secondary-school students: teachers upload their courses and students ask questions to a chatbot that answers from that material, like a course that comes to life. The app relies on language models (Llama 3.2 / Phi-4, in the cloud on Azure or locally with Ollama). I was still a beginner at the time: this hackathon was my first real contact with AI applications, and it taught me a lot about teamwork, agile collaboration and building a working prototype in a short time.",
    images: ["/images/events/mic/group.jpg", "/images/events/mic/team.jpg", "/images/events/mic/audience.jpg", "/images/events/mic/break.jpg", "/images/events/mic/banner.jpg"],
    tags: ["AI / LLM", "Azure", "Ollama", "React", "Python", "Pitch", "Teamwork"],
  },
]

export function Achievements() {
  return (
    <Section id="competitions" title="Competitions & events">
      <Box sx={{ border: "1px solid var(--border-strong)", bgcolor: "var(--bg-surface)" }}>
        {/* Log header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            px: 2,
            py: 1,
            bgcolor: "var(--nav-bg)",
            color: "var(--nav-text)",
          }}
        >
          <MonoLabel sx={{ color: "inherit" }}>Event log</MonoLabel>
          <MonoLabel sx={{ color: "inherit", opacity: 0.7 }}>{achievements.length} entries</MonoLabel>
        </Box>

        {achievements.map((item, index) => (
          <Box key={item.code} component="article" sx={{ borderTop: index === 0 ? "none" : "1px solid var(--border-strong)" }}>
            {/* Log line */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: { xs: 1, sm: 3 },
                px: 2,
                py: 1,
                borderBottom: "1px solid var(--border-color)",
                bgcolor: "var(--bg-subtle)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.82rem",
                color: "var(--text-tertiary)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              <Box component="span" sx={{ color: "var(--color-warning)", fontWeight: 600 }}>▲ {item.code}</Box>
              <span>{item.year}</span>
              <span>{item.level}</span>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1.2fr" },
                gap: { xs: 2.5, md: 4 },
                p: { xs: 2, md: 3 },
              }}
            >
              <ImageCarousel fit="contain" images={item.images} alt={item.title} height={{ xs: 220, md: 300 }} />
              <Box>
                <Typography sx={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: { xs: "1.6rem", md: "2rem" }, lineHeight: 1.1 }}>
                  {item.title}
                </Typography>
                <Typography sx={{ mt: 0.75, color: "var(--trend)", fontWeight: 600 }}>{item.subtitle}</Typography>
                <Typography sx={{ mt: 2, mb: 2.5, color: "var(--text-secondary)", lineHeight: 1.7 }}>{item.description}</Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {item.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Section>
  )
}
