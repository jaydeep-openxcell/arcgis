import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
import './globals.css'

// const geistSans = localFont({
//   src: './fonts/helvetica.ttf',
//   variable: '--font-geist-sans',
//   weight: '100 900',
// })
// const geistMono = localFont({
//   src: './fonts/helvetica.ttf',
//   variable: '--font-geist-mono',
//   weight: '100 900',
// })

export const metadata: Metadata = {
  title: 'ArcGIS Compliance Tool',
  description: 'Ontario HSP & EEE Collection Site Assessment',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`${inter.className} ${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
