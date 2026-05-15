import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Ban Prevention Toolkit — Early Warning System for Stripe Account Risks',
  description: 'Monitor your Stripe account health metrics, transaction patterns, and risk indicators before Stripe bans occur. Real-time alerts for e-commerce businesses and SaaS founders.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="42285f16-c6b0-444d-bcce-6e9c161971ff"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
