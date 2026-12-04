"use client"

import { Box, Typography, Stack } from "@mui/material"
import BoltIcon from "@mui/icons-material/Bolt"
import Diversity3Icon from "@mui/icons-material/Diversity3"
import SearchIcon from "@mui/icons-material/Search"
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome"
import { Section, MonoLabel } from "./ui"

const softSkills = [
  {
    skill: "Adaptability & Initiative",
    icon: <BoltIcon fontSize="small" />,
    situation:
      "During the Automated Warehouse project, my teammates lost interest in the work, leaving me to handle the project largely on my own.",
    action:
      "I brought the necessary equipment home and worked independently. I reorganized the tasks and managed the development myself.",
    result:
      "The final system worked flawlessly, and the group succeeded thanks to my dedication and problem-solving.",
  },
  {
    skill: "Teamwork",
    icon: <Diversity3Icon fontSize="small" />,
    situation:
      "During the Electronic Dice Game project, our team had to organize tasks efficiently to make the project succeed.",
    action:
      "Each member presented their strengths and areas for improvement. Tasks were assigned by strength, and we helped each other in our weaker areas.",
    result:
      "The project was completed successfully and everyone gained skills and confidence: mutual support made the team stronger.",
  },
  {
    skill: "Problem Solving",
    icon: <SearchIcon fontSize="small" />,
    situation:
      "At the start of the automated warehouse project, the stepper motors would not work, blocking the whole project.",
    action:
      "I studied the datasheet, reviewed the wiring and tested the connections systematically until I found the error and corrected it.",
    result:
      "The motor worked and the project moved forward. I learned to fully understand a component's documentation before using it.",
  },
  {
    skill: "Autonomy & Responsibility",
    icon: <AutoAwesomeIcon fontSize="small" />,
    situation: "Financing my studies requires me to work student jobs while keeping high academic standards.",
    action: "I set up a strict schedule to balance work shifts and study time.",
    result:
      "I kept strong academic results while being financially independent, proving I can handle heavy workloads.",
  },
]

const modules = [
  {
    slot: "01",
    title: "Industrial & Automation",
    skills: [
      "Siemens PLC (TIA Portal)",
      "Schneider Electric PLC",
      "HMI / SCADA design",
      "PID control loops",
      "Industrial networks (Profinet, Modbus)",
      "MES 4.0 / ERP integration",
      "Digital twin (CIROS)",
      "Automation & robotics",
    ],
  },
  {
    slot: "02",
    title: "Embedded & IoT",
    skills: [
      "ESP32, Arduino",
      "Embedded C / C++",
      "Industrial IoT (IIoT)",
      "LoRa / LoRaWAN",
      "MQTT",
      "Node-RED",
    ],
  },
  {
    slot: "03",
    title: "Software Development",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React & Next.js",
      "React Native",
      "Node.js & Express",
      "Python (Flask, pydicom)",
      "Computer vision (OpenCV)",
      "Deep learning (PyTorch)",
      "Java",
      "Visual Basic",
    ],
  },
  {
    slot: "04",
    title: "Infrastructure & Data",
    skills: [
      "SQL (MySQL, PostgreSQL)",
      "SurrealDB",
      "Prisma ORM",
      "Docker & Docker Compose",
      "GitLab CI/CD",
      "Linux administration",
      "Windows Server",
      "Traefik reverse proxy",
      "Radius, DHCP, DNS",
    ],
  },
]

/** One skill family drawn as an I/O card in a PLC rack. */
function RackModule({ slot, title, skills }: (typeof modules)[number]) {
  return (
    <Box sx={{ border: "1px solid var(--border-strong)", bgcolor: "var(--bg-surface)", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "var(--nav-bg)", color: "var(--nav-text)", px: 1.5, py: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <MonoLabel sx={{ color: "inherit", opacity: 0.7 }}>Slot {slot}</MonoLabel>
        <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#43c27c" }} aria-hidden />
      </Box>
      <Box sx={{ px: 1.5, pt: 1.5, pb: 1 }}>
        <Typography sx={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.2rem", lineHeight: 1.15, mb: 1.5 }}>
          {title}
        </Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
          {skills.map((s, i) => (
            <Box
              component="li"
              key={s}
              sx={{
                display: "grid",
                gridTemplateColumns: "28px 10px 1fr",
                alignItems: "center",
                gap: 1,
                py: 0.6,
                borderTop: "1px dashed var(--border-color)",
                fontSize: "1rem",
                color: "var(--text-secondary)",
              }}
            >
              <Box component="span" sx={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-tertiary)" }}>
                I{slot.slice(-1)}.{i}
              </Box>
              <Box component="span" aria-hidden sx={{ width: 8, height: 8, bgcolor: "var(--color-success)" }} />
              {s}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export function Skills() {
  return (
    <>
      <Section id="skills" title="Hard skills" kicker="Technical toolkit">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
            gap: 2,
            p: { xs: 1.5, md: 2 },
            bgcolor: "var(--bg-subtle)",
            border: "1px solid var(--border-color)",
            // DIN rail
            backgroundImage:
              "linear-gradient(to bottom, transparent calc(50% - 10px), var(--border-color) calc(50% - 10px), var(--border-color) calc(50% + 10px), transparent calc(50% + 10px))",
          }}
        >
          {modules.map((m) => (
            <RackModule key={m.slot} {...m} />
          ))}
        </Box>
      </Section>

      <Section id="soft-skills" title="Soft skills" kicker="Proven in real projects">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2.5 }}>
          {softSkills.map((s) => (
            <Box key={s.skill} sx={{ border: "1px solid var(--border-strong)", bgcolor: "var(--bg-surface)" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2.5, py: 1.75, borderBottom: "1px solid var(--border-color)" }}>
                <Box sx={{ color: "var(--trend)", display: "flex" }}>{s.icon}</Box>
                <Typography sx={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.25rem" }}>{s.skill}</Typography>
              </Box>
              <Stack sx={{ px: 2.5, py: 2 }} spacing={1.25}>
                {(
                  [
                    ["S", "Situation", s.situation],
                    ["A", "Action", s.action],
                    ["R", "Result", s.result],
                  ] as const
                ).map(([letter, label, text]) => (
                  <Box key={letter} sx={{ display: "grid", gridTemplateColumns: "26px 1fr", gap: 1.5 }}>
                    <Box
                      title={label}
                      sx={{
                        width: 26,
                        height: 26,
                        display: "grid",
                        placeItems: "center",
                        border: "1px solid var(--border-strong)",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        bgcolor: letter === "R" ? "var(--accent)" : "transparent",
                        color: letter === "R" ? "var(--accent-contrast)" : "var(--text-primary)",
                      }}
                    >
                      {letter}
                    </Box>
                    <Typography sx={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.6 }}>
                      <Box component="span" sx={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                        {label}:{" "}
                      </Box>
                      {text}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      </Section>
    </>
  )
}
