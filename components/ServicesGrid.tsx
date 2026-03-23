'use client'
import { motion } from 'framer-motion'

const services = [
  'Web Development',
  'App Development',
  'UI/UX Design',
  'Brand Identity',
  'Motion Graphics',
  'Maintenance'
]

export default function ServicesGrid() {
  return (
    <section className="py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold mb-10">Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ rotateX: 5, rotateY: -5 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10"
          >
            <h3 className="text-lg font-medium">{s}</h3>
            <p className="text-sm text-gray-400 mt-2">
              High-quality {s.toLowerCase()} tailored to your needs.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}