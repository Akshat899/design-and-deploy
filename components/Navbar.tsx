'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <div className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/5 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-lg">Design & Deploy</h1>
        <div className="hidden md:flex gap-6 text-sm">
          <Link href="/services">Services</Link>
          <Link href="/work">Work</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <motion.a
          href="/start"
          whileHover={{ scale: 1.05 }}
          className="bg-blue-500 px-4 py-2 rounded-full text-sm"
        >
          Start Project
        </motion.a>
      </div>
    </div>
  )
}