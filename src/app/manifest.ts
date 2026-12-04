import type { MetadataRoute } from "next"

// Lets the site be installed on a phone's home screen with the TSCJ icon.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Christan Tchayep — Portfolio",
    short_name: "CT",
    start_url: "/",
    display: "standalone",
    theme_color: "#0B1220",
    background_color: "#0B1220",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }
}
