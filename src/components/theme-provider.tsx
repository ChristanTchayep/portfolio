"use client"

import React, { useState, useEffect, useMemo, createContext, useContext } from "react"
import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter"

const ThemeContext = createContext({
  darkMode: false,
  toggleDarkMode: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false)

  // The inline script in layout.tsx already set data-theme before paint: sync state with it.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDarkMode(document.documentElement.dataset.theme === "dark")
  }, [])

  const toggleDarkMode = () => {
    const next = !darkMode
    const value = next ? "dark" : "light"
    document.documentElement.dataset.theme = value
    try {
      localStorage.setItem("theme", value)
    } catch {}
    setDarkMode(next)
  }

  // Colours mostly come from the CSS variables in globals.css, so both modes look right
  // even before React has read the saved theme.
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: darkMode ? "#4fb8e0" : "#0a6f96" },
          success: { main: darkMode ? "#43c27c" : "#2b7a4b" },
          background: {
            default: darkMode ? "#141a1e" : "#d3d7da",
            paper: darkMode ? "#1c2429" : "#e7eaec",
          },
          text: {
            primary: darkMode ? "#e4e9ec" : "#172026",
            secondary: darkMode ? "#aab6bd" : "#3e4a53",
          },
          divider: darkMode ? "#334047" : "#b3bbc1",
        },
        typography: {
          htmlFontSize: 17,
          fontFamily: "var(--font-body)",
          h1: { fontFamily: "var(--font-display)", fontWeight: 700 },
          h2: { fontFamily: "var(--font-display)", fontWeight: 700 },
          h3: { fontFamily: "var(--font-display)", fontWeight: 700 },
          h4: { fontFamily: "var(--font-display)", fontWeight: 600 },
          h5: { fontFamily: "var(--font-display)", fontWeight: 600 },
          h6: { fontFamily: "var(--font-display)", fontWeight: 600 },
          button: { fontFamily: "var(--font-mono)", fontWeight: 600, textTransform: "none" },
        },
        shape: { borderRadius: 0 },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: { backgroundColor: "var(--bg-page)", color: "var(--text-primary)" },
            },
          },
          MuiButton: {
            defaultProps: { disableElevation: true },
          },
          MuiPaper: {
            styleOverrides: { root: { backgroundImage: "none" } },
          },
        },
      }),
    [darkMode],
  )

  return (
    <AppRouterCacheProvider>
      <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
        <MuiThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </MuiThemeProvider>
      </ThemeContext.Provider>
    </AppRouterCacheProvider>
  )
}
