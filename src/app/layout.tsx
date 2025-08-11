
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from "@/components/ui/sonner" // Import the sonner component

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Creators Club Clone',
  description: 'A directory of the best creators.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster richColors /> {/* Add the Toaster component here */}
      </body>
    </html>
  )
}
