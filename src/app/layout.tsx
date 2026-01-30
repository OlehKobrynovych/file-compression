import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../index.css'
import Header from '@/components/Header'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Binary Tools - Encoder & Decoder',
  description: 'Convert files and text to binary, HEX, and RLE formats. Encode and decode binary data.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
      </body>
    </html>
  )
}
