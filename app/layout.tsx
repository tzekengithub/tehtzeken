import type { Metadata } from 'next'
import './globals.css'
import { CustomCursor } from '@/components/CustomCursor'
import { KonamiEgg } from '@/components/KonamiEgg'

export const metadata: Metadata = {
  title: 'Teh Tze Ken — AI Web Dev & EdTech Founder | Penang, Malaysia',
  description:
    '17-year-old solo founder building AI-powered websites, web apps, and EdTech platforms. Based in Penang, Malaysia. KenTeach creator. 1st Runner-Up Coolest Projects Malaysia 2024.',
  keywords: [
    'web developer Penang',
    'AI website Malaysia',
    'Next.js developer',
    'EdTech founder',
    'KenTeach',
    'SME website Penang',
  ],
  authors: [{ name: 'Teh Tze Ken' }],
  creator: 'Teh Tze Ken',
  metadataBase: new URL('https://tzeken.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_MY',
    url: 'https://tzeken.dev',
    siteName: 'Teh Tze Ken Portfolio',
    title: 'Teh Tze Ken — AI Web Dev & EdTech Founder | Penang, Malaysia',
    description:
      '17-year-old solo founder building AI-powered websites, web apps, and EdTech platforms. Based in Penang, Malaysia.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Teh Tze Ken — AI Web Dev & EdTech Founder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Teh Tze Ken — AI Web Dev & EdTech Founder',
    description: '17. Solo. Shipping. Building AI websites from Penang, Malaysia.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://tzeken.dev',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0a] text-white font-grotesk antialiased overflow-x-hidden">
        <div className="noise-overlay" aria-hidden="true" />
        <CustomCursor />
        <KonamiEgg />
        {children}
      </body>
    </html>
  )
}
