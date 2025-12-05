import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans, Unbounded } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] })
const unbounded = Unbounded({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Flux - Deploy with Confidence",
  description:
    "Flux is a global deployment platform designed for developers who demand speed, reliability, and simplicity.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body
        className={`${plusJakartaSans.className} antialiased`}
        style={
          {
            // @ts-ignore
            "--font-display": plusJakartaSans.style.fontFamily,
          } as React.CSSProperties
        }
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}

