import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/lib/auth-context'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Advisor in a Box - AI-Powered Business Advisory',
  description: 'Get expert-validated business advice powered by AI. Our human-in-the-loop system ensures you get the best guidance for your entrepreneurial journey.',
  keywords: 'business advisor, AI consultant, startup advice, entrepreneurship, business strategy',
  authors: [{ name: 'Advisor in a Box Team' }],
  openGraph: {
    title: 'Advisor in a Box - AI-Powered Business Advisory',
    description: 'Get expert-validated business advice powered by AI',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advisor in a Box - AI-Powered Business Advisory',
    description: 'Get expert-validated business advice powered by AI',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
