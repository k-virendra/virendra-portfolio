import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LoadingScreen from '@/components/LoadingScreen'

export const metadata: Metadata = {
  title: 'Virendra Kumar | Full Stack & Mobile App Developer',
  description:
    'Portfolio of Virendra Kumar — Full Stack & Mobile App Developer with 6+ years of experience building cross-platform React Native apps and modern web applications with Next.js for global clients.',
  keywords: [
    'Full Stack Developer',
    'Mobile App Developer',
    'React Native Developer',
    'Next.js Developer',
    'TypeScript',
    'iOS',
    'Android',
    'Virendra Kumar',
  ],
  authors: [{ name: 'Virendra Kumar' }],
  openGraph: {
    title: 'Virendra Kumar | Full Stack & Mobile App Developer',
    description:
      'Building full stack web and mobile products with React Native, Next.js, TypeScript, and modern tooling.',
    url: 'https://virendrakumar.dev',
    siteName: 'Virendra Kumar Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Virendra Kumar | Full Stack & Mobile App Developer',
    description: 'Full Stack & Mobile App Developer — React Native · Next.js · TypeScript',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <LoadingScreen />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
