import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX, FiExternalLink, FiCamera, FiCheckCircle } from 'react-icons/fi'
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
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold font-display">Real Travel Sights & Views</h3>
        </div>
        {images.length > 0 && status === 'ready' && (
          <span className="text-xs text-midnight-900/60 dark:text-sand-100/60 flex items-center gap-1">
            <FiCheckCircle size={12} className="text-emerald-500" /> {images.length} verified photos
          </span>
        )}
      </div>

      {status === 'loading' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-2xl" />
          ))}
        </div>
      )}

      {status === 'error' && (
        <ErrorState
          title="Gallery unavailable"
          message="We couldn't load photos for this destination."
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      )}

      {status === 'ready' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <motion.button
              key={img.id || i}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActive(img)}
              className="group relative aspect-square overflow-hidden rounded-2xl text-left bg-black/5 dark:bg-white/5"
            >
              <img
                src={img.small}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 text-white">
                <span className="text-[10px] font-medium uppercase tracking-wider text-coral-300">
                  {img.source || 'Verified Photo'}
                </span>
                <p className="text-xs font-medium line-clamp-2 leading-tight">
                  {img.caption || img.alt}
                </p>
              </div>

              {img.isLead && (
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-coral-500 text-white text-[10px] font-semibold uppercase tracking-wider shadow-sm">
                  Official Lead
                </div>
              )}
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
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <img
                src={active.regular || active.full}
                alt={active.alt}
                className="w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mt-4 text-white/80 text-xs sm:text-sm">
                <div>
                  <p className="font-semibold text-white">{active.caption || active.alt}</p>
                  <p className="text-white/60 text-xs mt-0.5">Credit: {active.credit}</p>
                </div>
                <div className="flex items-center gap-3">
                  {active.creditUrl && (
                    <a
                      href={active.creditUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                    >
                      <FiExternalLink size={13} /> Source Page
                    </a>
                  )}
                  <button
                    onClick={() => setActive(null)}
                    className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    aria-label="Close"
                  >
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
