import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Water4All - Hydrate People. Advertise Smarter.",
  description:
    "Turn every sip into valuable brand exposure. Water4All provides free water bottle distribution with advertising space to universities, gyms, events, and corporate venues.",
  keywords: "water bottle advertising, free water distribution, bottle marketing, brand awareness, advertising network",
  openGraph: {
    title: "Water4All - Hydrate People. Advertise Smarter.",
    description: "Turn every sip into valuable brand exposure through strategically distributed water bottles.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
