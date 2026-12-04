"use client"

import { useState } from "react"
import { IconButton, Box, Drawer, Container, Stack } from "@mui/material"
import { DarkModeOutlined, LightModeOutlined, Menu, Close } from "@mui/icons-material"
import { useTheme } from "./theme-provider"

const navLinks = [
  { label: "About me", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Skills", id: "skills" },
  { label: "Competitions", id: "competitions" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
]

const linkSx = {
  color: "var(--nav-text)",
  opacity: 0.8,
  textDecoration: "none",
  fontFamily: "var(--font-mono)",
  fontSize: "0.82rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  py: 0.5,
  borderBottom: "1px solid transparent",
  transition: "opacity 0.2s, border-color 0.2s",
  "&:hover": { opacity: 1, borderBottomColor: "var(--nav-text)" },
} as const

export function Navigation() {
  const { darkMode, toggleDarkMode } = useTheme()
  const [openMenu, setOpenMenu] = useState(false)

  const themeButton = (
    <IconButton
      onClick={toggleDarkMode}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      sx={{ color: "var(--nav-text)" }}
      size="small"
    >
      {darkMode ? <LightModeOutlined fontSize="small" /> : <DarkModeOutlined fontSize="small" />}
    </IconButton>
  )

  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{ position: "sticky", top: 0, zIndex: 1100, bgcolor: "var(--nav-bg)", height: 56 }}
    >
      <Container maxWidth="lg" sx={{ height: "100%" }}>
        <Box sx={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Monogram */}
          <Box
            component="a"
            href="#top"
            aria-label="Back to top"
            sx={{
              color: "var(--nav-text)",
              textDecoration: "none",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "1.35rem",
              letterSpacing: "-0.02em",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              component="span"
              sx={{ border: "2px solid var(--nav-text)", px: 0.75, lineHeight: 1.2 }}
            >
              CT
            </Box>
          </Box>

          {/* Desktop links */}
          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {navLinks.map((link) => (
              <Box key={link.id} component="a" href={`#${link.id}`} sx={linkSx}>
                {link.label}
              </Box>
            ))}
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            {themeButton}
            <IconButton
              aria-label="Open menu"
              onClick={() => setOpenMenu(true)}
              sx={{ color: "var(--nav-text)", display: { md: "none" } }}
              size="small"
            >
              <Menu />
            </IconButton>
          </Stack>
        </Box>
      </Container>

      {/* Mobile menu */}
      <Drawer
        anchor="right"
        open={openMenu}
        onClose={() => setOpenMenu(false)}
        slotProps={{
          paper: { sx: { width: 280, bgcolor: "var(--nav-bg)", backgroundImage: "none", p: 3 } },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 4 }}>
          <IconButton aria-label="Close menu" onClick={() => setOpenMenu(false)} sx={{ color: "var(--nav-text)" }}>
            <Close />
          </IconButton>
        </Box>
        <Stack spacing={3}>
          {navLinks.map((link) => (
            <Box
              key={link.id}
              component="a"
              href={`#${link.id}`}
              onClick={() => setOpenMenu(false)}
              sx={{ ...linkSx, fontSize: "1.02rem", alignSelf: "flex-start" }}
            >
              {link.label}
            </Box>
          ))}
        </Stack>
      </Drawer>
    </Box>
  )
}
