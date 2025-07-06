import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'SAMO',
  description: 'Personal website',
  icons: {
    icon: "/logo.svg"
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-[#1A1A1A] text-[#F3EEFC]`}>
        {children}
      </body>
    </html>
  )
}
