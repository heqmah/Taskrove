import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Web3Provider } from '@/contexts/Web3Context'
import { ThemeProvider as CustomThemeProvider } from '@/contexts/ThemeContext'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/toaster'
import { ErrorBoundary } from '@/components/shared/ErrorBoundary'
import { AuthProvider } from '@/contexts/AuthContext'
import { NotificationProvider } from '@/contexts/NotificationContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TaskRove - Empowering Women Through Decentralized Work',
  description: 'A blockchain-powered platform connecting women entrepreneurs with businesses through smart contracts and milestone-based payments.',
  keywords: 'blockchain, women empowerment, smart contracts, freelancing, Hedera',
  authors: [{ name: 'TaskRove Team' }],
  openGraph: {
    title: 'TaskRove - Empowering Women Through Decentralized Work',
    description: 'Join the revolution of decentralized work opportunities for women',
    images: ['/images/og-image.jpg'],
  },
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ErrorBoundary>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <CustomThemeProvider>
              <Web3Provider>
                <AuthProvider>
                  <NotificationProvider>
                    {children}
                    <Toaster />
                  </NotificationProvider>
                </AuthProvider>
              </Web3Provider>
            </CustomThemeProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
