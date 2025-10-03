import './globals.css'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Praktikum2',
  description: 'Praktikum Next.js - Latihan 2',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body className={inter.className}>
        {children}
        {/* JS Flowbite */}
        <Script src="https://unpkg.com/flowbite@latest/dist/flowbite.bundle.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
