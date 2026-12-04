"use client"

import { useState } from "react"
import { Box, Collapse, Typography } from "@mui/material"
import Image from "next/image"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import { Section, MonoLabel, StatusBadge, BlurredFill } from "./ui"

interface EducationItem {
  degree: string
  /** Option or specialisation, shown under the degree. */
  option?: string
  school: string
  authority: string
  place: string
  status: string
  tone: "success" | "trend"
  date: string
  /** Sentence before the degree, e.g. "obtained in 2023 – 2026 the academic degree of". */
  certifies: string
  image: string
  /** The image is a logo: shown on white, with padding. */
  logo?: boolean
  honours?: string
  summary: string
  programme?: { area: string; content: string }[]
}

const education: EducationItem[] = [
  {
    degree: "Master's in Cybersecurity",
    school: "Université libre de Bruxelles (ULB)",
    authority: "French Community of Belgium",
    place: "Brussels, Belgium",
    status: "In progress",
    tone: "success",
    date: "2026 – Present",
    certifies: "is enrolled since 2026 in the programme leading to the degree of",
    image: "/images/education/ulb.png",
    logo: true,
    summary:
      "Master's programme in cybersecurity, building on my industrial computing background to secure networks, systems and connected industrial equipment.",
  },
  {
    degree: "Bachelor's in Industrial Computing",
    option: "Systems & Networks",
    school: "Haute École Louvain en Hainaut (HELHa)",
    authority: "French Community of Belgium",
    place: "Charleroi, Belgium",
    status: "Completed",
    tone: "trend",
    date: "2023 – 2026",
    certifies: "obtained in 2023 – 2026 the academic degree of",
    image: "/images/education/helha.png",
    honours: "distinction",
    summary:
      "A hands-on curriculum linking industrial hardware and software, from the PLC on the shop floor to the applications that supervise it.",
    programme: [
      {
        area: "Industrial automation & control",
        content: "Siemens and Schneider PLC programming (TIA Portal), HMI / SCADA design, PID regulation, industrial networks (Profinet, Modbus).",
      },
      {
        area: "Techno Campus training",
        content: "Pneumatics, hydraulics, regulation (control loops) and electrical cabinet maintenance at the competence center.",
      },
      {
        area: "Electronics",
        content: "Circuit design, PCB assembly and soldering, power calculations and component limits.",
      },
      {
        area: "Embedded systems & IoT",
        content: "ESP32 and Arduino development in C / C++, sensors and actuators, LoRa and MQTT communication.",
      },
      {
        area: "Software development",
        content: "Web and mobile applications (React, Next.js, React Native, Node.js) and relational databases.",
      },
      {
        area: "Networks & systems",
        content: "Enterprise networking (routing, switching, VLANs), Linux and Windows Server administration, Docker, network services (DHCP, DNS, Radius).",
      },
      {
        area: "Cybersecurity",
        content: "Security fundamentals for industrial (OT) and IT networks.",
      },
      {
        area: "Bachelor's thesis",
        content: "Analysis and processing of DICOM medical imaging files for the Q-RadTIM research project, CeREF Technique.",
      },
    ],
  },
  {
    degree: "First-Year Physics",
    school: "University of Yaoundé I",
    authority: "Republic of Cameroon",
    place: "Yaoundé, Cameroon",
    status: "Completed",
    tone: "trend",
    date: "2022 – 2023",
    certifies: "successfully completed in 2022 – 2023 the",
    image: "/images/education/yaounde1.png",
    summary:
      "Foundation year in core scientific disciplines, with hands-on sessions in chemistry and physics laboratories.",
    programme: [
      { area: "Physics", content: "Mechanics, optics and general physics." },
      { area: "Chemistry", content: "General chemistry with laboratory sessions." },
      { area: "Mathematics", content: "Applied mathematics for the physical sciences." },
    ],
  },
]

/** Small quality-control style stamp, over the corner of the photo. */
function DistinctionStamp() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "absolute",
        right: 18,
        top: 118,
        width: 92,
        height: 92,
        borderRadius: "50%",
        border: "2px solid var(--color-success)",
        outline: "1px solid var(--color-success)",
        outlineOffset: 3,
        bgcolor: "var(--bg-elevated)",
        color: "var(--color-success)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        transform: "rotate(-10deg)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
        zIndex: 1,
      }}
    >
      <Box sx={{ fontSize: "0.95rem", lineHeight: 1 }}>★</Box>
      <Box sx={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.78rem", lineHeight: 1.05, textTransform: "uppercase" }}>
        With
        <br />
        distinction
      </Box>
      <Box sx={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.1em", mt: 0.25 }}>2026</Box>
    </Box>
  )
}

/** One degree, laid out like a diploma, with its programme details. */
function Diploma({ item }: { item: EducationItem }) {
  const [open, setOpen] = useState(false)
  const detailsId = `programme-${item.degree.replace(/\W+/g, "-").toLowerCase()}`

  return (
    <Box
      component="article"
      sx={{
        position: "relative",
        bgcolor: "var(--bg-surface)",
        border: "1px solid var(--border-strong)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* School photo or logo */}
      <Box sx={{ position: "relative", height: 160, borderBottom: "1px solid var(--border-strong)", overflow: "hidden", bgcolor: item.logo ? "#fff" : "var(--bg-elevated)" }}>
        {/* Photos are shown whole over a blurred copy; logos sit on white. */}
        {!item.logo && <BlurredFill src={item.image} />}
        <Box sx={{ position: "absolute", inset: item.logo ? 16 : 0 }}>
          <Image src={item.image} alt={item.school} fill sizes="(max-width: 900px) 100vw, 420px" style={{ objectFit: "contain" }} />
        </Box>
      </Box>
      {item.honours && <DistinctionStamp />}

      {/* Diploma body, inside an inner frame */}
      <Box
        sx={{
          m: 1.5,
          border: "1px solid var(--border-color)",
          px: { xs: 2, md: 2.5 },
          py: 2.5,
          textAlign: "center",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, mb: 2.5, pr: item.honours ? 10 : 0 }}>
          <MonoLabel>{item.date}</MonoLabel>
          <StatusBadge label={item.status} tone={item.tone} />
        </Box>

        <MonoLabel>{item.authority}</MonoLabel>
        <Typography sx={{ mt: 0.5, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.03em", lineHeight: 1.2 }}>
          {item.school}
        </Typography>
        <Typography sx={{ color: "var(--text-tertiary)", fontSize: "0.95rem" }}>{item.place}</Typography>

        <Typography sx={{ mt: 2.5, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.35rem" }}>Christan TCHAYEP</Typography>
        <Typography sx={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>{item.certifies}</Typography>

        <Typography component="h3" sx={{ mt: 1.5, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.6rem", lineHeight: 1.15 }}>
          {item.degree}
        </Typography>
        {item.option && (
          <MonoLabel sx={{ mt: 0.5, color: "var(--trend)", fontWeight: 600, letterSpacing: "0.12em" }}>{item.option}</MonoLabel>
        )}
        {item.honours && (
          <Typography sx={{ mt: 1.25, fontWeight: 700, color: "var(--color-success)" }}>★ with {item.honours}</Typography>
        )}

        <Typography sx={{ mt: 2.5, color: "var(--text-secondary)", lineHeight: 1.65, textAlign: "left" }}>{item.summary}</Typography>

        {item.programme && (
          <Box sx={{ mt: "auto", pt: 2.5, textAlign: "left" }}>
            <Box
              component="button"
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={detailsId}
              sx={{
                all: "unset",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                boxSizing: "border-box",
                px: 1.5,
                py: 1,
                border: "1px solid var(--border-strong)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                color: "var(--text-primary)",
                "&:hover": { bgcolor: "var(--bg-subtle)" },
                "&:focus-visible": { outline: "2px solid var(--trend)", outlineOffset: 2 },
              }}
            >
              Programme details
              <ExpandMoreIcon fontSize="small" sx={{ transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "none" }} />
            </Box>
            <Collapse in={open} id={detailsId}>
              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  m: 0,
                  p: 0,
                  borderLeft: "1px solid var(--border-color)",
                  borderRight: "1px solid var(--border-color)",
                  borderBottom: "1px solid var(--border-color)",
                }}
              >
                {item.programme.map((p) => (
                  <Box component="li" key={p.area} sx={{ px: 1.5, py: 1.1, borderTop: "1px dashed var(--border-color)" }}>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.95rem" }}>{p.area}</Typography>
                    <Typography sx={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.55 }}>{p.content}</Typography>
                  </Box>
                ))}
              </Box>
            </Collapse>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
          gap: 3,
        }}
      >
        {education.map((item) => (
          <Diploma key={item.degree} item={item} />
        ))}
      </Box>
    </Section>
  )
}
