import { ImageResponse } from "next/og"

// Preview image shown when the site link is shared (1200 × 630 is the standard size).
export const alt = "Christan Tchayep — Industrial Computing & Cybersecurity"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 80px",
          background: "#0B1220",
          color: "#E4E9EC",
          fontFamily: "sans-serif",
        }}
      >
        {/* CT shield, same as the site icon */}
        <svg width="240" height="240" viewBox="0 0 512 512">
          <path fill="#22D3EE" d="M256 16L476 96V256C476 372 388 452 256 498C124 452 36 372 36 256V96Z" />
          <path fill="none" stroke="#0B1220" strokeWidth="50" d="M240 174H194A82 82 0 0 0 194 338H240M270 174H430M350 174V363" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05 }}>Christan Tchayep</div>
          <div style={{ marginTop: 18, fontSize: 27, color: "#22D3EE", letterSpacing: 1 }}>
            INDUSTRIAL COMPUTING · CYBERSECURITY · IOT
          </div>
          <div style={{ marginTop: 30, fontSize: 28, color: "#9AA8B2", lineHeight: 1.4, maxWidth: 680 }}>
            Bachelor with distinction · Master&apos;s student at ULB · Researcher at CeREF
          </div>
        </div>
      </div>
    ),
    size,
  )
}
