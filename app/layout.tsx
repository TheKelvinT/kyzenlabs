import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kyzen Labs | Software Specialist',
  description: 'We are a software development company that specializes in building custom software solutions for businesses.',
  generator: 'Kyzen Labs',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
