import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Venkata Sai Patcha | Full Stack Java Developer',
  description:
    'Portfolio of Venkata Sai Patcha — Full Stack Java Developer specializing in Spring Boot, REST APIs, microservices, and enterprise application development.',
  keywords: [
    'Venkata Sai Patcha',
    'Full Stack Java Developer',
    'Spring Boot',
    'Java Developer',
    'Backend Engineer',
    'REST API',
    'Microservices',
    'Portfolio',
  ],
  authors: [{ name: 'Venkata Sai Patcha' }],
  generator: 'v0.app',
  openGraph: {
    title: 'Venkata Sai Patcha | Full Stack Java Developer',
    description:
      'Full Stack Java Developer building scalable enterprise applications with Java, Spring Boot, and modern web technologies.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0B1120',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${poppins.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
