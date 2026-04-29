import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BrandForge — AI Business Launch Platform',
  description: 'Build your brand with AI agents. Logo, website, Instagram, business plan, and more.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-white antialiased">{children}</body>
    </html>
  )
}
