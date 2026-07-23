import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiExternalLink } from 'react-icons/fi'
import GlassCard from '../common/GlassCard'
import { Skeleton } from '../common/Skeleton'
import ErrorState from '../common/ErrorState'
import { getDestinationImages } from '../../services/imageService'

export default function Gallery({ name }) {
  const [images, setImages] = useState([])
  const [status, setStatus] = useState('loading')
  const [active, setActive] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (!name) return
    setStatus('loading')
    getDestinationImages(name)
      .then((data) => {
        setImages(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [name, reloadKey])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <GlassCard delay={0.2}>
      <p className="eyebrow mb-4">Gallery</p>

      {status === 'loading' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square" />
          ))}
        </div>
      )}

      {status === 'error' && (
        <ErrorState title="Gallery unavailable" message="We couldn't load photos for this destination." onRetry={() => setReloadKey((k) => k + 1)} />
      )}

      {status === 'ready' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <motion.button
              key={img.id}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setActive(img)}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={img.small}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </motion.button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              <img src={active.regular} alt={active.alt} className="w-full max-h-[80vh] object-contain rounded-2xl" />
              <div className="flex items-center justify-between mt-3 text-white/70 text-sm">
                <span>{active.credit}</span>
                <div className="flex items-center gap-3">
                  {active.creditUrl && (
                    <a href={active.creditUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white">
                      <FiExternalLink size={14} /> Source
                    </a>
                  )}
                  <button onClick={() => setActive(null)} className="flex items-center gap-1 hover:text-white" aria-label="Close">
                    <FiX size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}
