import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SkillSwap Live - B2B SaaS Expert Consultation Platform',
  description: 'Real-time expert consultations for your organization',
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
