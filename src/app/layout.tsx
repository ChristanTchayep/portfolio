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

export const metadata: Metadata = {
  title: "Christan Tchayep — Industrial Computing & Cybersecurity",
  description:
    "Portfolio of Christan Tchayep: bachelor's in industrial computing (with distinction), master's student in cybersecurity at ULB and researcher at the CeREF. Automation, embedded systems, IoT and security.",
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
