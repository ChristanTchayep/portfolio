"use client"

import { Box, Typography } from "@mui/material"
import { Section, MonoLabel, Tag } from "./ui"

interface Step {
  /** Chronological Grafcet step number; step 1 is the initial step. */
  number: number
  role: string
  org: string
  place: string
  date: string
  active?: boolean
  description: string
  tags: string[]
  /** Condition shown on the transition below this step (it leads up to this step). */
  transition?: string
}

// Most recent first. Steps keep their chronological number, so the Grafcet reads
// from the bottom (initial step 1) up to the active step.
const steps: Step[] = [
  {
    number: 2,
    role: "Researcher",
    org: "CeREF Technique · HELHa",
    place: "Mons, Belgium",
    date: "2026 – Present",
    active: true,
    description:
      "I continue working on Q-RadTIM as a researcher, on the analysis and processing of DICOM medical imaging data. The project improves the quality control of radiology equipment with multi-density phantoms, image recognition and AI-based predictive maintenance. I also built NACE Explorer, a web scraping tool that completes exports of Belgian organisations with their official website and contact e-mail.",
    tags: ["DICOM", "Predictive maintenance", "Python", "Web scraping", "Data processing", "AI"],
    transition: "Bachelor's degree obtained with distinction",
  },
  {
    number: 1,
    role: "Intern — Bachelor's thesis",
    org: "CeREF Technique · HELHa",
    place: "Mons, Belgium",
    date: "2025 – 2026",
    description:
      "Thesis internship on the Q-RadTIM research project (Quality Radiology Through Intelligent Monitoring), which improves the quality control of radiology equipment. I designed and built a complete pipeline for DICOM medical imaging files: real-time folder monitoring, metadata extraction, storage and an interactive dashboard to follow acquisition parameters over time. I then added an image recognition module that detects artefacts on images of a multi-density phantom with two ResNet18 models.",
    tags: ["Python", "pydicom", "SurrealDB", "Next.js", "Docker", "GitLab CI/CD", "OpenCV", "PyTorch"],
  },
]

function StepBox({ step, hasNext }: { step: Step; hasNext: boolean }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "52px 1fr", md: "64px 1fr" }, gap: { xs: 2, md: 3 } }}>
      {/* Grafcet step square, with the link down to the next step */}
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Box
          aria-hidden
          sx={{
            position: "relative",
            width: { xs: 44, md: 52 },
            height: { xs: 44, md: 52 },
            border: "2px solid var(--border-strong)",
            bgcolor: "var(--bg-elevated)",
            display: "grid",
            placeItems: "center",
            fontFamily: "var(--font-mono)",
            fontWeight: 600,
            fontSize: "1.1rem",
            color: "var(--text-primary)",
            // Initial step: double square
            outline: step.number === 1 ? "2px solid var(--border-strong)" : "none",
            outlineOffset: 3,
          }}
        >
          {step.number}
          {step.active && (
            <Box
              sx={{
                position: "absolute",
                bottom: 4,
                width: 9,
                height: 9,
                borderRadius: "50%",
                bgcolor: "var(--color-success)",
                animation: "led-blink 2.4s infinite",
              }}
            />
          )}
        </Box>
        {hasNext && <Box aria-hidden sx={{ flexGrow: 1, width: 2, bgcolor: "var(--border-strong)", mt: step.number === 1 ? "5px" : 0 }} />}
      </Box>

      {/* Action block */}
      <Box component="article" sx={{ border: "1px solid var(--border-strong)", bgcolor: "var(--bg-surface)" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
            px: 2.5,
            py: 1,
            borderBottom: "1px solid var(--border-color)",
            bgcolor: "var(--bg-subtle)",
          }}
        >
          <MonoLabel>{step.date}</MonoLabel>
          {step.active && <MonoLabel sx={{ color: "var(--color-success)", fontWeight: 600 }}>● Active step</MonoLabel>}
        </Box>
        <Box sx={{ p: 2.5 }}>
          <Typography component="h3" sx={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.6rem", lineHeight: 1.1 }}>
            {step.role}
          </Typography>
          <Typography sx={{ mt: 0.5, color: "var(--trend)", fontWeight: 600 }}>
            {step.org} <Box component="span" sx={{ color: "var(--text-tertiary)", fontWeight: 400 }}>· {step.place}</Box>
          </Typography>
          <Typography sx={{ mt: 1.75, mb: 2, color: "var(--text-secondary)", lineHeight: 1.7, maxWidth: 820 }}>
            {step.description}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
            {step.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

/** Vertical link between two steps, with a transition bar and its condition. */
function Transition({ label }: { label?: string }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "52px 1fr", md: "64px 1fr" }, gap: { xs: 2, md: 3 }, height: 72 }}>
      <Box sx={{ position: "relative", display: "flex", justifyContent: "center" }} aria-hidden>
        <Box sx={{ width: 2, height: "100%", bgcolor: "var(--border-strong)" }} />
        {/* Upward link: Grafcet marks it with an arrow */}
        <Box
          sx={{
            position: "absolute",
            top: 6,
            width: 0,
            height: 0,
            borderLeft: "6px solid transparent",
            borderRight: "6px solid transparent",
            borderBottom: "9px solid var(--border-strong)",
          }}
        />
        <Box sx={{ position: "absolute", top: "50%", width: 24, height: 3, bgcolor: "var(--border-strong)", transform: "translateY(-50%)" }} />
      </Box>
      {label && (
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <MonoLabel sx={{ color: "var(--text-secondary)" }}>
            <Box component="span" sx={{ color: "var(--color-success)" }}>✓ </Box>
            {label}
          </MonoLabel>
        </Box>
      )}
    </Box>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Work experience">
      {steps.map((step, i) => (
        <Box key={step.role}>
          <StepBox step={step} hasNext={i < steps.length - 1} />
          {i < steps.length - 1 && <Transition label={step.transition} />}
        </Box>
      ))}
    </Section>
  )
}
