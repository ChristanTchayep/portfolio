import { Box, Container } from "@mui/material"

export function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: "1px solid var(--border-color)", py: 3 }}>
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.88rem",
          color: "var(--text-tertiary)",
        }}
      >
        <span>© {new Date().getFullYear()} Christan Tchayep.</span>
        <Box component="a" href="#top" sx={{ color: "inherit", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
          Back to top ↑
        </Box>
      </Container>
    </Box>
  )
}
