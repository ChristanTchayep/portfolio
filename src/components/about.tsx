"use client"

import { Box, Typography, Stack } from "@mui/material"
import { FR, GB } from "country-flag-icons/react/3x2"
import { Section, MonoLabel } from "./ui"

/** Age today, counted in Belgian time (the server runs in UTC). */
export function calculateAge(): number {
  const [year, month, day] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Brussels" })
    .format(new Date())
    .split("-")
    .map(Number)
  let age = year - 2003
  // Birthday: 10 March 2003.
  if (month < 3 || (month === 3 && day < 10)) age--
  return age
}

const specs: { label: string; value: React.ReactNode }[] = [
  {
    label: "Languages",
    value: (
      <Stack spacing={0.5}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <FR title="French" style={{ width: 22, height: 15, flexShrink: 0 }} />
          <strong>French</strong> <Box component="span" sx={{ color: "var(--text-tertiary)" }}>Native</Box>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <GB title="English" style={{ width: 22, height: 15, flexShrink: 0 }} />
          <strong>English</strong> <Box component="span" sx={{ color: "var(--text-tertiary)" }}>Intermediate (B1)</Box>
        </Box>
      </Stack>
    ),
  },
  { label: "Based in", value: "Charleroi, Belgium — since 2023" },
  { label: "Origin", value: "Cameroon" },
  { label: "Current role", value: "Researcher, CeREF Technique (HELHa) — Q-RadTIM" },
  {
    label: "Education",
    value: (
      <Stack spacing={0.25}>
        <span>Master&apos;s in Cybersecurity, ULB — in progress</span>
        <span>Bachelor&apos;s in Industrial Computing, HELHa — with distinction</span>
      </Stack>
    ),
  },
  { label: "Core domains", value: "Automation · Embedded systems · IoT · Cybersecurity · Programming" },
  { label: "Hobbies", value: "Piano, music, soccer" },
]

const features = [
  "Programs Siemens and Schneider PLCs, HMIs and control loops",
  "Builds embedded firmware for ESP32 and Arduino",
  "Develops web and mobile apps that supervise industrial systems",
  "Processes DICOM medical imaging data, from metadata to AI image analysis",
  "Reads the datasheet before wiring the component",
]

/** Personal profile laid out like a component datasheet. */
function Datasheet() {
  return (
    <Box
      sx={{
        bgcolor: "var(--bg-elevated)",
        border: "1px solid var(--border-strong)",
        boxShadow: "var(--shadow-hard)",
        color: "var(--text-primary)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 2,
          px: { xs: 2, md: 3 },
          pt: 2.5,
          pb: 1.5,
          borderBottom: "3px double var(--border-strong)",
        }}
      >
        <Box>
          <MonoLabel>Datasheet</MonoLabel>
          <Typography sx={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: { xs: "1.6rem", md: "2rem" }, lineHeight: 1.1 }}>
            CT-2003
          </Typography>
          <Typography sx={{ color: "var(--text-secondary)", fontSize: "1.02rem" }}>
            Industrial computing profile
          </Typography>
        </Box>
        <Box sx={{ textAlign: "right" }}>
          <MonoLabel>Rev. {new Date().getFullYear()}</MonoLabel>
          <MonoLabel sx={{ color: "var(--color-success)", fontWeight: 600 }}>● Active</MonoLabel>
        </Box>
      </Box>

      <Box sx={{ px: { xs: 2, md: 3 }, py: 2.5 }}>
        <MonoLabel sx={{ color: "var(--text-primary)", fontWeight: 600, mb: 1 }}>1 · Specifications</MonoLabel>
        <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", fontSize: "1rem", mb: 3 }}>
          <tbody>
            {specs.map((s) => (
              <Box component="tr" key={s.label} sx={{ borderTop: "1px solid var(--border-color)", "&:last-of-type": { borderBottom: "1px solid var(--border-color)" } }}>
                <Box
                  component="th"
                  scope="row"
                  sx={{
                    textAlign: "left",
                    verticalAlign: "top",
                    width: { xs: 110, md: 140 },
                    py: 1,
                    pr: 2,
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.76rem",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "var(--text-tertiary)",
                  }}
                >
                  {s.label}
                </Box>
                <Box component="td" sx={{ py: 1 }}>{s.value}</Box>
              </Box>
            ))}
          </tbody>
        </Box>

        <MonoLabel sx={{ color: "var(--text-primary)", fontWeight: 600, mb: 1 }}>2 · Features</MonoLabel>
        <Box component="ul" sx={{ m: 0, pl: 2.5, color: "var(--text-secondary)", fontSize: "1rem", "& li": { mb: 0.5 } }}>
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </Box>
      </Box>

      <Box sx={{ px: { xs: 2, md: 3 }, py: 1, borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between" }}>
        <MonoLabel sx={{ fontSize: "0.68rem" }}>Christan Tchayep · Charleroi</MonoLabel>
        <MonoLabel sx={{ fontSize: "0.68rem" }}>Page 1 / 1</MonoLabel>
      </Box>
    </Box>
  )
}

export function About() {
  const paragraphSx = { color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.75 }

  return (
    <Section id="about" title="About me">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
          gap: { xs: 5, md: 6 },
          alignItems: "start",
        }}
      >
        <Stack spacing={2}>
          <Typography sx={paragraphSx}>
            I am {calculateAge()} years old. Born in Cameroon, I completed my primary and secondary education
            there, graduating from high school in 2022, then successfully completed a first year of physics at the
            University of Yaoundé I.
          </Typography>
          <Typography sx={paragraphSx}>
            Passionate about computer science and eager to go deeper, I applied for a student visa to study
            industrial computing abroad. I have been living in Belgium since 2023, where I obtained my
            bachelor&apos;s degree in industrial computing at HELHa with distinction. I am now pursuing a
            Master&apos;s in cybersecurity at ULB, while working as a researcher at HELHa&apos;s CeREF on the
            Q-RadTIM project.
          </Typography>
          <Typography sx={paragraphSx}>
            Throughout my studies my parents have always encouraged and supported me. Alongside my courses, I
            take on student jobs to finance my education and cover my living expenses, which taught me
            responsibility, autonomy and perseverance.
          </Typography>
          <Typography sx={paragraphSx}>
            My goal is to join a company working in industrial IT, to play an active role in technological
            progress and contribute to society&apos;s development.
          </Typography>
        </Stack>

        <Datasheet />
      </Box>
    </Section>
  )
}
