import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AdsTracker | Never Miss a Competitor Ad',
  description: 'Automated competitor ad monitoring from Facebook Ad Library. Track changes, detect new campaigns, and stay ahead of your competition.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

