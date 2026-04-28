import './styles/globals.css'
import React from 'react'

export const metadata = {
  title: 'Legal Bridge - Figma Implementation',
  description: 'Converted from Figma to Next.js + Tailwind'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-white">
          {children}
        </main>
      </body>
    </html>
  )
}
