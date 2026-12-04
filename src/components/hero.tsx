"use client"

import { Box, Container, Typography, Button, Stack, IconButton, Tooltip } from "@mui/material"
import MailOutlineIcon from "@mui/icons-material/MailOutline"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import GitHubIcon from "@mui/icons-material/GitHub"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import { calculateAge } from "./about"
import Image from "next/image"
import { MonoLabel } from "./ui"
import { getEmail, GITHUB_URL, LINKEDIN_URL } from "./contact-details"

const socials = [
  // No href: the mailto is built on click, so the address is not in the HTML.
  { label: "Email", onClick: () => (window.location.href = `mailto:${getEmail()}`), icon: <MailOutlineIcon fontSize="small" /> },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: <LinkedInIcon fontSize="small" /> },
  { label: "GitHub", href: GITHUB_URL, icon: <GitHubIcon fontSize="small" /> },
]

/** Portrait shown as an industrial HMI operator panel. */
function OperatorPanel() {
  const rows = [
    { key: "Status", value: "Researcher · CeREF", led: "var(--color-success)" },
    { key: "Studies", value: "MSc Cybersecurity · ULB" },
    { key: "Degree", value: "BSc Industrial Computing ★" },
    { key: "Location", value: "Charleroi, BE" },
  ]

  return (
    <Box
      sx={{
        width: { xs: "100%", sm: 340 },
        bgcolor: "#172026",
        p: 1.5,
        pb: 2,
        boxShadow: "var(--shadow-hard)",
        border: "1px solid #0b0f12",
      }}
    >
      {/* Bezel header */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.25, px: 0.5 }}>
        <MonoLabel sx={{ color: "#8a98a1", fontSize: "0.7rem" }}>HMI · Operator profile</MonoLabel>
        <Stack direction="row" spacing={0.75} aria-hidden>
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#43c27c", animation: "led-blink 2.4s infinite" }} />
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#e6b422", opacity: 0.35 }} />
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#f07a74", opacity: 0.35 }} />
        </Stack>
      </Box>

      {/* Screen */}
      <Box sx={{ bgcolor: "#e7eaec", color: "#172026", border: "3px solid #0b0f12" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            px: 1.25,
            py: 0.5,
            bgcolor: "#0a6f96",
            color: "#f3f5f6",
            fontFamily: "var(--font-mono)",
            fontSize: "0.74rem",
            letterSpacing: "0.06em",
          }}
        >
          <span>CT-{new Date().getFullYear()}</span>
          <span>RUN</span>
        </Box>
        <Box sx={{ position: "relative", width: "100%", aspectRatio: "4 / 3" }}>
          {/* preload: visible at first load, so it is fetched right away. */}
          <Image src="/images/profile/portrait.jpg" alt="Portrait of Christan Tchayep" fill preload sizes="340px" style={{ objectFit: "cover" }} />
        </Box>
        <Box component="dl" sx={{ m: 0 }}>
          {rows.map((row) => (
            <Box
              key={row.key}
              sx={{
                display: "grid",
                gridTemplateColumns: "84px 1fr",
                alignItems: "center",
                px: 1.25,
                py: 0.6,
                borderTop: "1px solid #b3bbc1",
              }}
            >
              <Box component="dt" sx={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", textTransform: "uppercase", color: "#4f5c65" }}>
                {row.key}
              </Box>
              <Box component="dd" sx={{ m: 0, display: "flex", alignItems: "center", gap: 0.75, fontSize: "0.92rem", fontWeight: 600 }}>
                {row.led && <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: row.led, flexShrink: 0 }} />}
                {row.value}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Physical buttons */}
      <Stack direction="row" spacing={1} sx={{ mt: 1.5, px: 0.5 }} aria-hidden>
        {["F1", "F2", "F3", "F4"].map((f) => (
          <Box
            key={f}
            sx={{
              flex: 1,
              textAlign: "center",
              py: 0.4,
              border: "1px solid #334047",
              bgcolor: "#1c2429",
              color: "#8a98a1",
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
            }}
          >
            {f}
          </Box>
        ))}
      </Stack>
    </Box>
  )
}

export function Hero() {
  return (
    <Box id="hero" sx={{ borderBottom: "1px solid var(--border-color)" }}>
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
            gap: { xs: 5, md: 8 },
            alignItems: "center",
          }}
        >
          <Box>
            <Typography
              component="h1"
              sx={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: { xs: "3rem", sm: "4rem", md: "5.25rem" },
                lineHeight: 1,
                letterSpacing: "-0.01em",
                color: "var(--text-primary)",
              }}
            >
              Christan Tchayep
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: { xs: "1rem", md: "1.2rem" },
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--trend)",
              }}
            >
              Industrial computing · Cybersecurity · IoT
            </Typography>

            <Box
              component="a"
              href="#education"
              sx={{
                mt: 2.5,
                display: "inline-flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1.25,
                px: 1.5,
                py: 0.9,
                border: "1px solid var(--color-success)",
                bgcolor: "var(--bg-subtle)",
                color: "var(--text-primary)",
                textDecoration: "none",
                transition: "background-color 0.2s",
                "&:hover": { bgcolor: "var(--bg-surface)" },
              }}
            >
              <Box component="span" sx={{ fontWeight: 600 }}>
                Bachelor&apos;s in Industrial Computing
              </Box>
              <Box component="span" sx={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-tertiary)" }}>
                HELHa · 2026
              </Box>
            </Box>

            <Stack spacing={1.5} sx={{ mt: 3, maxWidth: 600, color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.65 }}>
              <span>Hi, I am Christan, {calculateAge()}. I graduated with distinction in industrial computing from HELHa, and I am now a Master&apos;s student in cybersecurity at ULB.</span>
              <span>I also work as a researcher at HELHa&apos;s CeREF on Q-RadTIM, a project that processes DICOM medical imaging data for the predictive maintenance of radiology equipment.</span>
              <span>I bridge embedded hardware and modern software: PLCs, microcontrollers, industrial networks and the apps that supervise them. In 2025 I competed in the national finals of WorldSkills Belgium in Industry 4.0.</span>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              {socials.map((s) => (
                <Tooltip key={s.label} title={s.label}>
                  <IconButton
                    {...(s.href
                      ? { component: "a", href: s.href, target: "_blank", rel: "noopener noreferrer" }
                      : { onClick: s.onClick })}
                    aria-label={s.label}
                    sx={{ color: "var(--text-secondary)", borderRadius: 0, "&:hover": { color: "var(--text-primary)", bgcolor: "var(--bg-subtle)" } }}
                  >
                    {s.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2.5, maxWidth: 600 }}>
              <Button
                href="#contact"
                sx={{
                  flex: 1,
                  py: 1.4,
                  bgcolor: "var(--accent)",
                  color: "var(--accent-contrast)",
                  border: "1px solid var(--accent)",
                  letterSpacing: "0.04em",
                  "&:hover": { bgcolor: "var(--text-secondary)", borderColor: "var(--text-secondary)" },
                }}
                endIcon={<MailOutlineIcon fontSize="small" />}
              >
                Get in touch
              </Button>
              <Button
                href="#projects"
                sx={{
                  flex: 1,
                  py: 1.4,
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-strong)",
                  letterSpacing: "0.04em",
                  "&:hover": { bgcolor: "var(--bg-subtle)" },
                }}
                endIcon={<ArrowForwardIcon fontSize="small" />}
              >
                View projects
              </Button>
            </Stack>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <OperatorPanel />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
