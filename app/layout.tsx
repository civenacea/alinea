import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.khorashadizadeh.ir'),
  title: 'Eng. Seyed Ali Khorashadizadeh | Civil Engineer & Architect',
  description: 'Civil engineering, construction management, supervision, and project execution by Eng. Seyed Ali Khorashadizadeh, M.Sc. Architecture.',
  applicationName: 'Seyed Ali Khorashadizadeh',
  openGraph: {
    type: 'website',
    url: 'https://www.khorashadizadeh.ir',
    title: 'Eng. Seyed Ali Khorashadizadeh | Civil Engineer & Architect',
    description: 'Engineering discipline. Architectural perspective. Thoughtful delivery for projects built to last.',
    siteName: 'Seyed Ali Khorashadizadeh',
  },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#171717',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
