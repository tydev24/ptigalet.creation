import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ptigalet Création - Bijoux Artisanaux | Bernard Lassémillante",
  description:
    "Découvrez les créations uniques de Bernard Lassémillante : bijoux faits main en pierres naturelles et gold filled. Élégance naturelle et éclat subtil depuis La Réunion.",
  generator: "v0.app",
  keywords: "bijoux artisanaux, pierres naturelles, gold filled, La Réunion, fait main, Bernard Lassémillante",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
