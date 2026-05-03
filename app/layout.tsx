import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Invoice Late Fee Calculator — Automate Overdue Fees',
  description: 'Automatically calculate compounding late fees on overdue invoices. Built for freelancers, consultants, and agencies billing $50K+ annually.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="820cc486-f8e1-4460-9f11-27be8dbe355d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
