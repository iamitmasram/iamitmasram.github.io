// @ts-ignore - Next.js handles global CSS imports and generates the required types during build.
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
      subsets: ['latin'],
      display: 'swap',
})

export const metadata: Metadata = {
      title: "Amit Masram",
      description: "Amit Masram Wikipedia",
}; export default function RootLayout({
      children,
}: {
      children: React.ReactNode
}) {
      return (
            <html lang="en">
                  <body>
                        {children}
                        <Analytics />
                  </body>
            </html>
      )
}
