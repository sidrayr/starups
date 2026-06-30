import type { Metadata, Viewport } from 'next'
import { Cairo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { I18nProvider } from '@/lib/i18n'
import SpotlightBackground from '@/components/ui/spotlight-background'
import { CursorGradient } from '@/components/ui/cursor-gradient'
import './globals.css'

const cairo = Cairo({ 
  subsets: ["arabic", "latin"],
  variable: "--font-cairo"
});

export const metadata: Metadata = {
  title: 'Startups - We design your professional website',
  description: 'We provide professional web design and development services to turn your ideas into a unique digital reality',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#8b5cf6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" className="bg-background">
      <body className={`${cairo.variable} font-sans antialiased`}>
        <SpotlightBackground />
        <CursorGradient />
        <I18nProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </I18nProvider>
      </body>
    </html>
  )
}
