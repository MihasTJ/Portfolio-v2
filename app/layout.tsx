import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Portfolio — Strony Premium dla Lokalnych Przedsiębiorców',
  description:
    'Projektuję doświadczenia cyfrowe dla lokalnych przedsiębiorców, którzy chcą wyglądać jak liderzy rynku. Next.js 14, PageSpeed 100, SEO 100.',
  keywords: ['Next.js', 'portfolio', 'web developer', 'landing page', 'ecommerce', 'SEO', 'premium'],
  openGraph: {
    title: 'Portfolio — Strony Premium',
    description: 'Projektuję strony, które sprzedają za Ciebie.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${jakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-white text-[#121212] font-jakarta antialiased">
        {children}
      </body>
    </html>
  )
}
