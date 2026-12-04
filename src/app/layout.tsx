import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Semi_Condensed, Red_Hat_Mono } from "next/font/google";
import ThemeProvider from "../components/theme-provider";
import { Navigation } from "../components/navigation";
import { Footer } from "../components/footer";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
});
const barlowSc = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-sc",
});
const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-red-hat-mono",
});

const title = "Christan Tchayep — Industrial Computing & Cybersecurity"
const description =
  "Portfolio of Christan Tchayep, industrial computing graduate based in Charleroi, Belgium, and cybersecurity master's student at ULB in Brussels. Bachelor with distinction, researcher at CeREF, WorldSkills Belgium Industry 4.0 national finalist - PLC, IoT, LoRa, React and Python projects."

export const metadata: Metadata = {
  // Turns relative links (such as the preview image) into full URLs for other sites.
  metadataBase: new URL("https://christan.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  // Preview shown when the link is shared (Discord, LinkedIn, WhatsApp, Facebook...).
  // The image comes from src/app/opengraph-image.tsx.
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Christan Tchayep Portfolio",
    title,
    description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title, description },
  // Icons come from src/app: favicon.ico, icon.svg, apple-icon.png, manifest.ts.
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
};

// Applied before the first paint so the saved theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${barlow.variable} ${barlowSc.variable} ${redHatMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* suppressHydrationWarning: browser extensions (Grammarly, Dark Reader…) add attributes to <body>. */}
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Navigation />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
