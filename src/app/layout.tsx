import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import AuthProvider from '@/src/components/providers/AuthProvider'
import NavBar from '@/src/components/layout/NavBar'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Emoji Maker',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <AuthProvider>
          <NavBar />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
