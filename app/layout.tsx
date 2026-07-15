import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LenisProvider } from "@/components/lenis-provider"
import ClickSpark from "@/components/click-spark"
import "./globals.css"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://avntae.com"
const siteDescription =
  "AVNTAE is an exclusive ecosystem connecting visionary fashion talent with global houses, luxury brands, and ambitious creative teams."
const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AVNTAE",
  url: siteUrl,
  description: siteDescription,
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AVNTAE",
  url: siteUrl,
  description: siteDescription,
  logo: `${siteUrl}/star.svg`,
}

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const _jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AVNTAE | Curated creative partnerships",
    template: "%s | AVNTAE",
  },
  description: siteDescription,
  keywords: ["AVNTAE", "fashion", "creative partnerships", "luxury", "talent"],
  generator: "v0.app",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "AVNTAE",
    title: "AVNTAE | Curated creative partnerships",
    description: siteDescription,
    images: [
      {
        url: "/readme-homepage.png",
        width: 1200,
        height: 630,
        alt: "AVNTAE homepage preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AVNTAE | Curated creative partnerships",
    description: siteDescription,
    images: ["/readme-homepage.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/star.svg",
    apple: "/star.svg",
  },
}

export const viewport: Viewport = {
  themeColor: "#9932CC",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className={`font-sans antialiased`} suppressHydrationWarning>
        <ClickSpark
          sparkColor="#9932CC"
          sparkSize={12}
          sparkRadius={20}
          sparkCount={8}
          duration={400}
          easing="ease-out"
        >
          <LenisProvider>{children}</LenisProvider>
        </ClickSpark>
        <Analytics />
      </body>
    </html>
  )
}
