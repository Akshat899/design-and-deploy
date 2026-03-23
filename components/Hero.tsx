'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold tracking-tight"
      >
        Design and Deploy
      </motion.h1>

      <p className="mt-6 text-lg text-gray-300 max-w-xl">
        Premium Web, App & Design Services for Global Clients
      </p>

      <div className="mt-8 flex gap-4">
        <a href="/start" className="bg-blue-500 px-6 py-3 rounded-full">
          Start a Project
        </a>
        <a href="/work" className="border border-white/20 px-6 py-3 rounded-full">
          View Work
        </a>
      </div>

      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 blur-3xl rounded-full -z-10" />
    </section>
  )
}