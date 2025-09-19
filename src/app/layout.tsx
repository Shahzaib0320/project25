import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import Header from './components/Header'

export const metadata: Metadata = {
  title: 'Improved Site',
  description: 'Next.js 15 project with Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="p-8 max-w-4xl mx-auto">
          {children}
        </main>
      </body>
    </html>
  )
}
