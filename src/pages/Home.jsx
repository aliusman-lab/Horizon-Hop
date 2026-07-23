import { motion } from 'framer-motion'
import Hero from '../components/home/Hero'
import PopularDestinations from '../components/home/PopularDestinations'
import WhyChooseUs from '../components/home/WhyChooseUs'

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <Hero />
      <PopularDestinations />
      <WhyChooseUs />
    </motion.div>
  )
}
