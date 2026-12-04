"use client"

import { useState } from "react"
import { Box, Typography, Button } from "@mui/material"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import ExpandLessIcon from "@mui/icons-material/ExpandLess"
import { Section, ImageCarousel, Tag, MonoLabel, StatusBadge, type CarouselImage } from "./ui"

interface Project {
  title: string
  year: string
  status: string
  summary: string
  /** Paragraphs separated by a blank line. */
  description: string
  techStack: string[]
  images: CarouselImage[]
  /** Team projects: who worked on it, and on what. */
  contributors?: { name: string; role: string; href?: string }[]
}

const projects: Project[] = [
  {
    title: "NACE Explorer — Web Scraping & Data Enrichment",
    year: "CeREF Technique · 2026",
    status: "Completed",
    summary:
      "Fills an Excel export of Belgian organisations (BCE) with each one's official website and contact e-mail, through web search, scraping and verification.",
    description: `Built at the CeREF Technique: the user drops an Excel export of Belgian organisations from the Crossroads Bank for Enterprises (municipalities, public welfare centres, companies…) and gets back the same file completed with each organisation's official website and contact e-mail.

The engine runs in four steps. It first finds a candidate website from the BCE data, the domain of any known e-mail address and a web search (DuckDuckGo, or the Brave Search API when a key is available). It then re-checks the site by looking for the organisation's address, phone number and BCE number on its pages, scrapes the contact e-mail from the confirmed site, and finally exports the Excel file with a status per row ("Found" or "To check") and a sheet listing every e-mail it changed.

Rows are processed in parallel, and a SQLite cache lets a job resume exactly where it stopped after a crash or a shutdown. A Streamlit interface lets non-technical users drop files, follow the queue and history, stop or resume a job and download the result.

Quality is measured, not guessed: a reference set of real rows checked by hand is split into tuning and control rows, and a rule change is kept only if precision and coverage do not drop, above all on the control rows.`,
    techStack: ["Python", "Web scraping", "BeautifulSoup", "Requests", "pandas", "openpyxl", "SQLite", "Streamlit", "Brave Search API", "DuckDuckGo search"],
    images: [{ src: "/images/projects/nace-explorer/pipeline.svg", fit: "contain" }],
  },
  {
    title: "Q-RadTIM — DICOM Analysis & Supervision Platform",
    year: "Bachelor's thesis · CeREF",
    status: "Completed",
    summary:
      "Automated pipeline for medical imaging files: DICOM monitoring, metadata extraction, dashboard and AI artefact detection.",
    description: `Bachelor's thesis carried out at the CeREF Technique (HELHa) for Q-RadTIM (Quality Radiology Through Intelligent Monitoring), a research project supported by the French Community of Belgium (October 2025 – September 2027). It aims to improve the quality control of radiology equipment along three lines: AI-based predictive maintenance that anticipates failures before they affect image quality or the safety of patients and staff, new quality-control tools based on multi-density phantoms that reproduce the densities of human tissues, and standardised maintenance protocols for different types of equipment (conventional radiology, CT scanners...).

My part was the data side of the project. I built a complete, fully automated chain. A Python watcher (watchdog) detects new DICOM files in real time, pydicom extracts their metadata (including nested sequences, while large binary fields are summarised), and the data is stored in SurrealDB, a hybrid document and relational database, through SurrealQL queries over HTTP.

A Next.js and Material UI dashboard then displays the data with charts and filters, so technical staff can follow acquisition parameters over time and detect equipment drift early. The services run in Docker containers orchestrated with Docker Compose, and a GitLab CI/CD pipeline checks the backend and frontend, builds the images and publishes them to a registry.

Having finished ahead of schedule, I added the image recognition part. Images of the multi-density phantom are pre-processed with OpenCV (normalisation, Gaussian blur, Canny and Sobel edge detection), cut into 128x128 tiles, and classified by two ResNet18 models (image and edges) whose votes are combined to flag artefacts. A Gradio interface was used for prototyping.`,
    techStack: ["Python", "pydicom", "Watchdog", "Flask", "SurrealDB", "Next.js", "Material UI", "Chart.js", "Docker", "GitLab CI/CD", "OpenCV", "PyTorch (ResNet18)", "Gradio"],
    images: ["/images/projects/qradtim/dashboard.jpg", "/images/projects/qradtim/charts.jpg", "/images/projects/qradtim/architecture.jpg", "/images/projects/qradtim/phantom.jpg"],
  },
  {
    title: "Access Control System for Datacenter (LoRa)",
    year: "3rd year · Multidisciplinary project",
    status: "Completed",
    summary:
      "Two-factor access control (RFID badge and fingerprint) for a datacenter, autonomous at the edge, with access events sent over LoRa to a mobile monitoring app.",
    description: `Personal project for the third-year multidisciplinary project, which required an autonomous system with long-range communication. I designed an access control system for a sensitive area such as a datacenter: employees open the door with an RFID badge, while administrators must use their fingerprint. Separating the two methods gives each user profile its own authorisation level.

The system is fully autonomous: an ESP32 takes every access decision locally, so the door keeps working without any network and the attack surface stays small. I first started with an ESP8266, but its limited GPIOs and single usable UART caused hardware conflicts, so I moved to the ESP32 and its three hardware UARTs. Each bus was chosen for its strengths: SPI for the two RC522 RFID readers, UART for the R307S fingerprint sensor and the LoRa module, and two separate I2C buses for the LCD screens and the keypad to avoid address conflicts. An HC-SR04 sensor detects presence and an MG90S servo locks the door.

Access events travel over LoRa to a ChirpStack gateway, then through MQTT, Node-RED and a MySQL database running in Docker. Early tests showed lost packets and timing issues, so I reduced and standardised the payloads to respect LoRa airtime and duty-cycle limits. A React Native (Expo) mobile app, protected by a PIN stored on the device, receives the events in real time over WebSocket. The data flow is one-way on purpose: no command can be sent back to the door.

Faulty hardware, the microcontroller change and a mechanical redesign (from a stepper-driven sliding door to a servo lock) taught me to test, analyse, correct and validate each choice. Next improvements: named identities instead of badge UIDs, exit control and further LoRa optimisation.`,
    techStack: ["ESP32", "C++ (Embedded)", "RFID RC522", "Fingerprint R307S", "SPI / I2C / UART", "LoRa / ChirpStack", "MQTT", "Node-RED", "MySQL", "Docker", "React Native (Expo)", "WebSocket"],
    images: [
      { src: "/images/projects/lora/architecture.svg", fit: "contain" },
      "/images/projects/lora/structure.jpg",
      "/images/projects/lora/control-box.jpg",
      "/images/projects/lora/box.jpg",
      { src: "/images/projects/lora/mobile-app.jpg", fit: "contain" },
      "/images/projects/lora/lora-monitor.jpg",
      "/images/projects/lora/early-design.jpg",
    ],
  },
  {
    title: "Industrial Supervision & Digital Twin (MU3)",
    year: "3rd year",
    status: "Completed",
    summary: "Prototype 3D digital twin using MQTT to retrieve live data from Siemens PLCs, with a supervision website.",
    description: `As part of a group project, we developed a digital twin of the MU3 mini-factory featuring dual visualization: an immersive virtual reality interface using a VR headset, as well as a web dashboard enabling real-time monitoring of the facilities. The goal of this system was to effectively oversee the welding (Zone 3) and cutting/storage (Zone 4) areas.

The project relied on the collection and distribution of industrial data from Siemens PLCs, made available through a customized architecture. Following technical constraints encountered early in the project, we collectively evolved our solution toward a virtualized environment based on Proxmox and Docker, with data flow management handled via Node-RED and an MQTT broker.

Within the team, I focused primarily on developing the web interface. I contributed to the design and implementation of a comprehensive dashboard based on the T3 Stack, enabling real-time data visualization and ensuring data archiving in a MySQL database. Particular attention was paid to usability and the clarity of information to meet the needs of industrial monitoring.

This project resulted in a coherent and functional solution, combining immersive visualization and a web interface, thereby offering modern and intuitive monitoring of industrial processes.`,
    techStack: ["Next.js (T3 Stack)", "Node-RED", "MQTT", "Godot (GDScript)", "Docker/Proxmox", "Siemens PLC", "MySQL"],
    images: ["/images/projects/mu3/zone.jpg", "/images/projects/mu3/dashboard.jpg", "/images/projects/mu3/data-flow.png", "/images/projects/mu3/digital-twin.jpg"],
    contributors: [
      { name: "Christan Tchayep", role: "Web supervision dashboard (T3 Stack), MySQL archiving", href: "https://github.com/ChristanTchayep" },
      { name: "Stefan Popa", role: "Team member", href: "https://github.com/StefanPopa2001" },
    ],
  },
  {
    title: "Clarity — AI Revision Assistant",
    year: "Hackathon · MIC Wallonia · 2025",
    status: "Prototype",
    summary:
      "Chatbot that answers secondary-school students' questions from the courses their teachers uploaded, built during the AI4GOOD hackathon at the Microsoft Innovation Center.",
    description: `Built in a team during the AI4GOOD hackathon at the Microsoft Innovation Center (MIC) in Wallonia. The starting point: secondary-school students are overwhelmed by the volume of course material, lose time looking for the right information, and lack interactive tools, which pushes struggling students towards dropping out.

With Clarity, teachers upload their courses and the application prepares them so they can be searched. A student asks a question in a chat interface; Clarity finds the relevant passages of the course and a language model writes a short, clear answer from them, at any time of day.

The models are Llama 3.2 or Phi-4, and the application can run in the cloud on Microsoft Azure or fully locally with Ollama, depending on the school's needs.

I took part as a beginner: it was my first real contact with AI applications and a great way to learn from the team.

The roadmap presented at the pitch: a quick quiz after each answer, references to the course sections used, chat history, a revision calendar adapted to each student's level, and support for more course formats.`,
    techStack: ["Python", "React", "LLM", "Llama 3.2", "Phi-4", "Ollama", "Microsoft Azure"],
    images: [{ src: "/images/projects/clarity/architecture.svg", fit: "contain" }, "/images/events/mic/team.jpg", "/images/events/mic/group.jpg"],
  },
  {
    title: "Automated Warehouse System",
    year: "2nd year",
    status: "Completed",
    summary: "Automated warehouse with camera scanning, electromagnet picking and Raspberry Pi control.",
    description: `For this second-year project, my team and I designed an automated warehouse system. My tasks focused on the system architecture and the embedded programming, including motor control and communication with the Raspberry Pi. One of the main challenges was ensuring that the mobile camera could reliably scan items and that the electromagnet could collect them reliably after scanning. I also contributed to the electronic safety checks by performing power calculations and verifying component limits.

This project taught me the importance of considering real-world hardware constraints—such as lighting, mechanical latency, and electrical safety—when developing industrial software. It also confirmed the value of teamwork when everyone combines their strengths and supports one another.`,
    techStack: ["Express.js", "Node.js", "MySQL", "Microcontrollers", "Embedded Systems"],
    images: ["/images/projects/warehouse/warehouse-1.jpg", "/images/projects/warehouse/warehouse-2.jpg", "/images/projects/warehouse/warehouse-3.jpg", "/images/projects/warehouse/warehouse-4.jpg"],
  },
  {
    title: "Industrial Temperature Regulation",
    year: "2nd year",
    status: "Completed",
    summary: "Temperature control loop on a Siemens S7-1200: PID regulation, PWM fans and an HMI with alarms.",
    description: `For this automation project, the goal was to design a complete temperature control loop using Siemens industrial equipment. I was personally responsible for programming the PLC logic and designing the HMI visualization interface.

My mission was to implement a Compact PID controller to regulate a heating LED and configure PWM signals to control the cooling fans. To overcome the firmware incompatibilities that hindered communication between the S7-1200 and S7-1500 controllers, the professor allowed us to centralize supervision on a single controller, the S7-1200.

The final system featured a responsive HMI with real-time trends, alarm management and secure administrator access. This project was a decisive experience in mastering the environment of the TIA portal and adapting to material constraints in an industrial context.`,
    techStack: ["Siemens S7-1200", "TIA Portal", "HMI KTP600", "PID Control", "PWM", "QElectroTech"],
    images: ["/images/projects/temperature/regulation-1.jpg", "/images/projects/temperature/regulation-2.jpg", "/images/projects/temperature/regulation-3.jpg", "/images/projects/temperature/regulation-4.jpg"],
  },
  {
    title: "Guessing Game – PC Interface & P8055 Board",
    year: "2nd year",
    status: "Completed",
    summary: "VB.NET game reading a potentiometer through a Velleman P8055 interface board.",
    description: `This project was another opportunity to deepen my knowledge of interfacing a PC application with external hardware. I chose to develop this interactive game in VB.NET, as requested by the professor.

The core logic involved reading the analog signal from a potentiometer to simulate the user's response. At first, I had trouble understanding how each part of the Velleman 2003 P8055-1 interface board worked. After conducting some research and studying the test program, I finally understood the board's structure and completed my task.

Although the game itself is simple, this project highlighted the importance of understanding other people's code and reinforced the need to write clear, well-commented programs. It also gave me practical experience in reading hardware inputs and controlling outputs, which are essential skills when working with embedded systems.`,
    techStack: ["VB.NET", "Visual Studio", "P8055 Board"],
    images: ["/images/projects/guessing-game/interface.jpg", "/images/projects/guessing-game/game.jpg", "/images/projects/guessing-game/io-program.jpg"],
  },
  {
    title: "Dice System – PC Interface & Velleman Board PVM1001N",
    year: "1st year",
    status: "Completed",
    summary: "Two electronic dice shown on a PC and on LED matrices, written in C over serial communication.",
    description: `As part of my first year, I carried out a project to create two electronic dice displaying their values simultaneously on a PC and on two LED matrices driven by a Velleman PVM1001N board.

My mission was to implement random number generation, display patterns, and serial communication between the PC and the board in C. I tested each component individually, identified the failing elements, corrected wiring errors, and adjusted the communication logic to ensure perfect synchronization between the modules.

The system ultimately functioned correctly, displaying the matching value on the PC and the LED matrix. This project allowed me to acquire essential skills in digital electronics, low-level C programming, and hardware diagnostics, as well as a first concrete experience in software-hardware interfacing, reinforcing my overall understanding of embedded systems.`,
    techStack: ["C", "Microcontrollers", "Digital Electronics", "Serial Communication", "LED Matrix Control", "GANTT", "PERT"],
    images: ["/images/projects/dice/dice-1.jpg", "/images/projects/dice/dice-2.jpg"],
  },
]

const INITIAL_COUNT = 4
type TabId = "overview" | "details" | "stack" | "contributors"

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [tab, setTab] = useState<TabId>("overview")
  const paragraphs = project.description.split(/\n\s*\n/)
  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "details", label: "Details", count: paragraphs.length },
    { id: "stack", label: "Stack", count: project.techStack.length },
    ...(project.contributors
      ? [{ id: "contributors" as const, label: "Contributors", count: project.contributors.length }]
      : []),
  ]
  const idBase = `project-${index}`

  return (
    <Box component="article" sx={{ bgcolor: "var(--bg-surface)", border: "1px solid var(--border-strong)", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <Box sx={{ px: 2.5, pt: 2, pb: 1.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, mb: 0.75 }}>
          <MonoLabel>
            PRJ-{String(index + 1).padStart(2, "0")} · {project.year}
          </MonoLabel>
          <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {project.contributors && <StatusBadge label="Contributor" tone="trend" />}
            <StatusBadge label={project.status} tone={project.status === "Completed" ? "success" : "warning"} />
          </Box>
        </Box>
        <Typography component="h3" sx={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.4rem", lineHeight: 1.15 }}>
          {project.title}
        </Typography>
      </Box>

      {/* Tabs */}
      <Box role="tablist" aria-label={`${project.title} sections`} sx={{ display: "flex", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", bgcolor: "var(--bg-subtle)" }}>
        {tabs.map((t) => {
          const active = tab === t.id
          return (
            <Box
              key={t.id}
              component="button"
              role="tab"
              id={`${idBase}-tab-${t.id}`}
              aria-selected={active}
              aria-controls={`${idBase}-panel`}
              onClick={() => setTab(t.id)}
              sx={{
                all: "unset",
                cursor: "pointer",
                px: 2,
                py: 1,
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                color: active ? "var(--text-primary)" : "var(--text-tertiary)",
                fontWeight: active ? 600 : 400,
                bgcolor: active ? "var(--bg-surface)" : "transparent",
                boxShadow: active ? "inset 0 -2px 0 var(--trend)" : "none",
                "&:hover": { color: "var(--text-primary)" },
                "&:focus-visible": { outline: "2px solid var(--trend)", outlineOffset: -2 },
              }}
            >
              {t.label}
              {t.count !== undefined && (
                <Box component="span" sx={{ ml: 0.75, px: 0.6, border: "1px solid var(--border-color)", fontSize: "0.74rem" }}>
                  {t.count}
                </Box>
              )}
            </Box>
          )
        })}
      </Box>

      {/* Panel */}
      <Box id={`${idBase}-panel`} role="tabpanel" aria-labelledby={`${idBase}-tab-${tab}`} sx={{ p: 2.5, flexGrow: 1 }}>
        {tab === "overview" && (
          <>
            <Typography sx={{ color: "var(--text-secondary)", lineHeight: 1.6, mb: 2, minHeight: { md: "3.2em" } }}>{project.summary}</Typography>
            <ImageCarousel fit="contain" images={project.images} alt={project.title} height={{ xs: 220, md: 260 }} />
          </>
        )}
        {tab === "details" && (
          <Box sx={{ maxHeight: { md: 340 }, overflowY: "auto", pr: 1 }}>
            {paragraphs.map((p, i) => (
              <Typography key={i} sx={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "1.02rem", mb: 1.5 }}>
                {p}
              </Typography>
            ))}
          </Box>
        )}
        {tab === "contributors" && project.contributors && (
          <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
            {project.contributors.map((c) => (
              <Box
                component="li"
                key={c.name}
                sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1.25, borderBottom: "1px solid var(--border-color)" }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 34,
                    height: 34,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    border: "1px solid var(--border-strong)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                  }}
                >
                  {c.name.split(" ").map((w) => w[0]).join("")}
                </Box>
                <Box>
                  {c.href ? (
                    <Box
                      component="a"
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                        "&:hover": { color: "var(--trend)" },
                      }}
                    >
                      {c.name} ↗
                    </Box>
                  ) : (
                    <Typography sx={{ fontWeight: 600 }}>{c.name}</Typography>
                  )}
                  <Typography sx={{ color: "var(--text-tertiary)", fontSize: "0.95rem" }}>{c.role}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}
        {tab === "stack" && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
            {[...project.techStack].sort((a, b) => a.localeCompare(b)).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  )
}

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT)

  return (
    <Section id="projects" title="Projects">
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2.5 }}>
        {visible.map((p) => (
          <ProjectCard key={p.title} project={p} index={projects.indexOf(p)} />
        ))}
      </Box>

      {projects.length > INITIAL_COUNT && (
        <Button
          onClick={() => setShowAll((v) => !v)}
          endIcon={showAll ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          sx={{
            mt: 2.5,
            px: 2,
            color: "var(--text-primary)",
            border: "1px solid var(--border-strong)",
            bgcolor: "var(--bg-surface)",
            "&:hover": { bgcolor: "var(--bg-elevated)" },
          }}
        >
          {showAll ? "Show fewer projects" : `Show all ${projects.length} projects`}
        </Button>
      )}
    </Section>
  )
}
