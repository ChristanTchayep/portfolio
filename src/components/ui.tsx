"use client"

import { useState, type ReactNode } from "react"
import { Box, Container, Dialog, IconButton, Typography, type SxProps, type Theme } from "@mui/material"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"
import ZoomOutMapIcon from "@mui/icons-material/ZoomOutMap"
import CloseIcon from "@mui/icons-material/Close"
import Image from "next/image"

/* ---------- Layout ---------- */

export function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string
  title: string
  kicker?: string
  children: ReactNode
}) {
  return (
    <Box component="section" id={id} sx={{ py: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 3, md: 4 }, borderBottom: "2px solid var(--border-strong)", pb: 0.5 }}>
          {kicker && <MonoLabel sx={{ mb: 0.5 }}>{kicker}</MonoLabel>}
          <Typography
            component="h2"
            sx={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: { xs: "2rem", md: "2.75rem" },
              lineHeight: 1.1,
              color: "var(--text-primary)",
            }}
          >
            {title}
          </Typography>
        </Box>
        {children}
      </Container>
    </Box>
  )
}

/* ---------- Small text pieces ---------- */

export function MonoLabel({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <Typography
      component="div"
      sx={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.78rem",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "var(--text-tertiary)",
        ...sx,
      }}
    >
      {children}
    </Typography>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        px: 1,
        py: 0.25,
        border: "1px solid var(--border-color)",
        bgcolor: "var(--bg-subtle)",
        color: "var(--text-secondary)",
        fontSize: "0.88rem",
        lineHeight: 1.6,
      }}
    >
      {children}
    </Box>
  )
}

export function StatusBadge({ label, tone = "success" }: { label: string; tone?: "success" | "warning" | "trend" }) {
  const color = `var(--${tone === "trend" ? "trend" : `color-${tone}`})`
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        px: 1,
        py: 0.25,
        border: "1px solid",
        borderColor: color,
        color,
        fontFamily: "var(--font-mono)",
        fontSize: "0.74rem",
        fontWeight: 600,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      <Box component="span" sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: color }} />
      {label}
    </Box>
  )
}

/* ---------- Image carousel ---------- */

/**
 * Blurred, darkened copy of an image, filling its whole frame. Placed behind the same image
 * shown with objectFit "contain", it hides the empty sides. The parent must be position: relative.
 */
export function BlurredFill({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden
      fill
      // Blurred anyway: a tiny version is enough.
      sizes="64px"
      unoptimized={isSvg(src)}
      style={{ objectFit: "cover", filter: "blur(18px) brightness(0.75)", transform: "scale(1.15)" }}
    />
  )
}

/** SVGs are already light and sharp at any size: Next.js serves them as they are. */
export const isSvg = (src: string) => src.endsWith(".svg")

/** A path, or a path with its own fit (use "contain" for diagrams and screenshots). */
export type CarouselImage = string | { src: string; fit?: "cover" | "contain" }

export function ImageCarousel({
  images,
  alt,
  height = { xs: 220, md: 280 },
  fit = "cover",
}: {
  images: CarouselImage[]
  alt: string
  height?: number | Record<string, number | string>
  fit?: "cover" | "contain"
}) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  if (images.length === 0) return null

  const srcOf = (img: CarouselImage) => (typeof img === "string" ? img : img.src)
  const current = images[index]
  const currentFit = typeof current === "string" ? fit : (current.fit ?? fit)
  const go = (step: number) => setIndex((i) => (i + step + images.length) % images.length)
  const label = `${alt} — image ${index + 1} of ${images.length}`

  const arrowSx = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: 36,
    height: 36,
    borderRadius: 0,
    bgcolor: "var(--bg-elevated)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-strong)",
    "&:hover": { bgcolor: "var(--accent)", color: "var(--accent-contrast)" },
  } as const

  return (
    <>
      <Box
        sx={{
          position: "relative",
          height,
          overflow: "hidden",
          border: "1px solid var(--border-color)",
          bgcolor: "var(--bg-elevated)",
        }}
      >
        <Box
          component="button"
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge: ${label}`}
          sx={{
            all: "unset",
            position: "relative",
            display: "block",
            width: "100%",
            height: "100%",
            cursor: "zoom-in",
            "&:focus-visible": { outline: "2px solid var(--trend)", outlineOffset: -2 },
          }}
        >
          {/* With "contain", a blurred copy of the image fills the empty sides of the frame. */}
          {currentFit === "contain" && <BlurredFill src={srcOf(current)} />}
          <Image
            src={srcOf(current)}
            alt={label}
            fill
            sizes="(max-width: 900px) 100vw, 640px"
            unoptimized={isSvg(srcOf(current))}
            style={{ objectFit: currentFit }}
          />
        </Box>

        <IconButton
          aria-label="Enlarge image"
          onClick={() => setOpen(true)}
          sx={{ ...arrowSx, top: 8, left: "auto", right: 8, transform: "none" }}
        >
          <ZoomOutMapIcon sx={{ fontSize: 18 }} />
        </IconButton>

        {images.length > 1 && (
          <>
            <IconButton aria-label="Previous image" onClick={() => go(-1)} sx={{ ...arrowSx, left: 8 }}>
              <ArrowBackIosNewIcon sx={{ fontSize: 15 }} />
            </IconButton>
            <IconButton aria-label="Next image" onClick={() => go(1)} sx={{ ...arrowSx, right: 8 }}>
              <ArrowForwardIosIcon sx={{ fontSize: 15 }} />
            </IconButton>
            <Box
              sx={{
                position: "absolute",
                bottom: 8,
                right: 8,
                px: 1,
                bgcolor: "var(--nav-bg)",
                color: "var(--nav-text)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
              }}
            >
              {index + 1}/{images.length}
            </Box>
          </>
        )}
      </Box>

      {/* Full-screen viewer */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullScreen
        aria-label={alt}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1)
          if (e.key === "ArrowLeft") go(-1)
        }}
        slotProps={{ paper: { sx: { bgcolor: "rgba(10, 13, 15, 0.96)", backgroundImage: "none" } } }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: { xs: 2, md: 3 }, py: 1.5, color: "#e4e9ec" }}>
          <Box sx={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", letterSpacing: "0.04em" }}>
            {alt} · {index + 1}/{images.length}
          </Box>
          <IconButton aria-label="Close" onClick={() => setOpen(false)} sx={{ color: "#e4e9ec" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Box
          onClick={() => setOpen(false)}
          sx={{ position: "relative", flexGrow: 1, display: "flex", alignItems: "center", justifyContent: "center", px: { xs: 1, md: 10 }, pb: 3, minHeight: 0 }}
        >
          {/* width/height only reserve space: CSS "auto" keeps each image's real proportions. */}
          <Image
            src={srcOf(current)}
            alt={label}
            width={1920}
            height={1920}
            sizes="100vw"
            unoptimized={isSvg(srcOf(current))}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "auto",
              height: "auto",
              maxWidth: "100%",
              maxHeight: "calc(100vh - 110px)",
              objectFit: "contain",
              display: "block",
              background: isSvg(srcOf(current)) ? "#f3f5f6" : "transparent",
            }}
          />
          {images.length > 1 && (
            <>
              <IconButton
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation()
                  go(-1)
                }}
                sx={{ ...arrowSx, left: { xs: 8, md: 24 }, width: 48, height: 48 }}
              >
                <ArrowBackIosNewIcon />
              </IconButton>
              <IconButton
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation()
                  go(1)
                }}
                sx={{ ...arrowSx, right: { xs: 8, md: 24 }, width: 48, height: 48 }}
              >
                <ArrowForwardIosIcon />
              </IconButton>
            </>
          )}
        </Box>
      </Dialog>
    </>
  )
}
