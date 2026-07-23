import { motion } from 'framer-motion'

/** The base "premium card" used across every info section on the Destination page. */
export default function GlassCard({ children, className = '', delay = 0, as: Component = motion.div, ...props }) {
  return (
    <Component
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={`card p-6 sm:p-7 ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
