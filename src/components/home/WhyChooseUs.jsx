import { motion } from 'framer-motion'
import { FiCloud, FiMap, FiGlobe, FiHeart } from 'react-icons/fi'
import SectionTitle from '../common/SectionTitle'

const features = [
  {
    icon: FiCloud,
    title: 'Live weather, always current',
    description: 'Current conditions plus a 5-day outlook so you pack right the first time.',
  },
  {
    icon: FiGlobe,
    title: 'Culture at a glance',
    description: 'Currency, languages, time zone, and population — the context maps don\u2019t show.',
  },
  {
    icon: FiMap,
    title: 'See it before you go',
    description: 'An interactive map and real photo gallery for every destination.',
  },
  {
    icon: FiHeart,
    title: 'Build your shortlist',
    description: 'Save places you\u2019re considering and come back to them anytime — no account needed.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <SectionTitle
        align="center"
        eyebrow="Why VoyageAI"
        title="Everything you'd open ten tabs for, in one place"
        subtitle="We combine weather, geography, culture, and imagery into a single, calm view."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card p-6 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="h-11 w-11 rounded-xl bg-sunset-gradient flex items-center justify-center text-white mb-4">
              <f.icon size={20} />
            </div>
            <h3 className="font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-midnight-900/60 dark:text-sand-100/60">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
