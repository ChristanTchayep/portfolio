"use client"

import { useState } from "react"
import { Box, Typography } from "@mui/material"
import { Section, MonoLabel } from "./ui"
import { getEmail, getPhone, getPhoneHref, GITHUB_URL, LINKEDIN_URL } from "./contact-details"

interface ContactItem {
  label: string
  value?: string
  href?: string
  /** Hidden until the visitor clicks "Show …". */
  reveal?: { button: string; value: () => string; href: () => string }
}

const contactItems: ContactItem[] = [
  { label: "Email", reveal: { button: "Show e-mail", value: getEmail, href: () => `mailto:${getEmail()}` } },
  { label: "Phone", reveal: { button: "Show phone number", value: getPhone, href: getPhoneHref } },
  { label: "Location", value: "Charleroi, Belgium" },
  { label: "LinkedIn", value: "Christan Tchayep", href: LINKEDIN_URL },
  { label: "GitHub", value: "ChristanTchayep", href: GITHUB_URL },
  { label: "Status", value: "Open to opportunities" },
]

const linkSx = {
  color: "var(--text-primary)",
  fontWeight: 500,
  textDecoration: "underline",
  textUnderlineOffset: "3px",
  wordBreak: "break-word",
  "&:hover": { color: "var(--trend)" },
} as const

function ContactValue({ item }: { item: ContactItem }) {
  const [shown, setShown] = useState<{ value: string; href: string } | null>(null)

  if (item.reveal) {
    if (shown) {
      return (
        <Box component="a" href={shown.href} sx={linkSx}>
          {shown.value}
        </Box>
      )
    }
    const { button, value, href } = item.reveal
    return (
      <Box
        component="button"
        type="button"
        onClick={() => setShown({ value: value(), href: href() })}
        sx={{
          all: "unset",
          cursor: "pointer",
          px: 1.25,
          py: 0.4,
          border: "1px solid var(--border-strong)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          color: "var(--text-primary)",
          "&:hover": { bgcolor: "var(--bg-subtle)" },
          "&:focus-visible": { outline: "2px solid var(--trend)", outlineOffset: 2 },
        }}
      >
        {button}
      </Box>
    )
  }

  if (item.href) {
    const external = item.href.startsWith("http")
    return (
      <Box
        component="a"
        href={item.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        sx={linkSx}
      >
        {item.value}
        {external && " ↗"}
      </Box>
    )
  }

  return <Typography sx={{ fontWeight: 500 }}>{item.value}</Typography>
}

export function Contact() {
  return (
    <Section id="contact" title="Let's work together">
      <Typography sx={{ color: "var(--text-secondary)", fontSize: "1.05rem", mb: 3, maxWidth: 680 }}>
        I am open to new opportunities and collaborations. Feel free to contact me about industrial and
        technological IT projects.
      </Typography>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 1.5 }}>
        {contactItems.map((item) => (
          <Box key={item.label} sx={{ border: "1px solid var(--border-strong)", bgcolor: "var(--bg-surface)", px: 2, py: 1.5 }}>
            <MonoLabel sx={{ mb: 0.5 }}>{item.label}</MonoLabel>
            <ContactValue item={item} />
          </Box>
        ))}
      </Box>
    </Section>
  )
}
