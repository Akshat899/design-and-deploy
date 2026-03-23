import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Design and Deploy — Premium Digital Studio',
  description: 'From Concept to Launch, Flawlessly.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0a0f1c] text-white`}>{children}</body>
    </html>
  )
}
