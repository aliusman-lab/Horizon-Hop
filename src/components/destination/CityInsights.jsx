import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiUsers,
  FiTrendingUp,
  FiMaximize2,
  FiAward,
  FiGlobe,
  FiExternalLink,
  FiBookOpen,
  FiKey,
  FiCheckCircle,
  FiChevronDown,
  FiChevronUp,
  FiShield,
} from 'react-icons/fi'
import GlassCard from '../common/GlassCard'
import ApiKeyModal from '../common/ApiKeyModal'

export default function CityInsights({ cityData, onRefresh }) {
  const [showFullExtract, setShowFullExtract] = useState(false)
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false)

  if (!cityData) return null

  const {
    name,
    country,
    population,
    populationSource,
    elevationM,
    areaKm2,
    isCapital,
    websiteUrl,
    wikidataId,
    wikidataUrl,
    wikipediaUrl,
    description,
    extract,
    sourcesUsed,
    hasNinjaKey,
  } = cityData

  const elevationFt = elevationM != null ? Math.round(elevationM * 3.28084) : null
  const areaSqMi = areaKm2 != null ? Math.round(areaKm2 * 0.386102 * 10) / 10 : null

  return (
    <>
      <GlassCard delay={0.12} className="relative overflow-hidden">
        {/* Glow ambient background accent */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-coral-500/10 blur-3xl pointer-events-none" />

        {/* Header & Source Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-black/5 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-coral-600 dark:text-coral-400 flex items-center gap-1.5">
                <FiShield size={13} /> Verified City Intelligence
              </span>
              {wikidataId && (
                <a
                  href={wikidataUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="View Wikidata Entity"
                  className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-black/5 dark:bg-white/10 hover:bg-coral-500/10 hover:text-coral-500 transition-colors"
                >
                  {wikidataId}
                </a>
              )}
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-semibold">
              {name} {country && <span className="text-sm font-normal text-midnight-900/60 dark:text-sand-100/60">({country})</span>}
            </h3>
            {description && (
              <p className="text-xs sm:text-sm text-midnight-900/70 dark:text-sand-100/70 capitalize mt-0.5">
                {description}
              </p>
            )}
          </div>

          {/* Connected APIs Badges */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {sourcesUsed?.wikipedia && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">
                <FiCheckCircle size={12} /> Wikipedia API
              </span>
            )}
            {sourcesUsed?.wikidata && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium">
                <FiCheckCircle size={12} /> Wikidata API
              </span>
            )}
            <button
              onClick={() => setIsKeyModalOpen(true)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-medium transition-all ${
                sourcesUsed?.ninja
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25'
                  : 'bg-midnight-900/5 dark:bg-white/10 text-midnight-900/70 dark:text-sand-100/70 hover:bg-coral-500/10 hover:text-coral-500'
              }`}
              title="Click to configure API Ninjas City API"
            >
              <FiKey size={12} />
              {sourcesUsed?.ninja ? 'API Ninjas Active' : 'API Ninjas'}
            </button>
          </div>
        </div>

        {/* Real Encyclopedic Extract */}
        {extract && (
          <div className="mb-6 p-4 rounded-2xl bg-midnight-900/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <p className="text-xs font-semibold uppercase tracking-wider text-midnight-900/50 dark:text-sand-100/50 mb-1.5 flex items-center gap-1.5">
              <FiBookOpen size={13} /> Encyclopedic Overview
            </p>
            <p className="text-sm text-midnight-900/80 dark:text-sand-100/80 leading-relaxed">
              {showFullExtract ? extract : `${extract.slice(0, 220)}...`}
            </p>
            {extract.length > 220 && (
              <button
                onClick={() => setShowFullExtract((s) => !s)}
                className="mt-2 text-xs font-semibold text-coral-600 dark:text-coral-400 hover:underline flex items-center gap-1"
              >
                {showFullExtract ? (
                  <>Show less <FiChevronUp size={13} /></>
                ) : (
                  <>Read full overview <FiChevronDown size={13} /></>
                )}
              </button>
            )}
          </div>
        )}

        {/* Verified Data Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {/* Population */}
          <div className="p-3.5 rounded-2xl bg-midnight-900/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <div className="flex items-center justify-between text-coral-500 mb-1.5">
              <FiUsers size={16} />
              {populationSource && (
                <span className="text-[10px] font-medium text-midnight-900/50 dark:text-sand-100/50">
                  {populationSource}
                </span>
              )}
            </div>
            <p className="text-xs text-midnight-900/50 dark:text-sand-100/50">Population</p>
            <p className="text-lg font-semibold font-display mt-0.5">
              {population ? population.toLocaleString() : 'N/A'}
            </p>
          </div>

          {/* Elevation */}
          <div className="p-3.5 rounded-2xl bg-midnight-900/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <div className="text-sky-500 mb-1.5">
              <FiTrendingUp size={16} />
            </div>
            <p className="text-xs text-midnight-900/50 dark:text-sand-100/50">Elevation</p>
            <p className="text-lg font-semibold font-display mt-0.5">
              {elevationM != null ? `${elevationM.toLocaleString()} m` : 'N/A'}
            </p>
            {elevationFt != null && (
              <span className="text-[11px] text-midnight-900/50 dark:text-sand-100/50">
                {elevationFt.toLocaleString()} ft
              </span>
            )}
          </div>

          {/* Area */}
          <div className="p-3.5 rounded-2xl bg-midnight-900/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <div className="text-emerald-500 mb-1.5">
              <FiMaximize2 size={16} />
            </div>
            <p className="text-xs text-midnight-900/50 dark:text-sand-100/50">Area</p>
            <p className="text-lg font-semibold font-display mt-0.5">
              {areaKm2 != null ? `${areaKm2.toLocaleString()} km²` : 'N/A'}
            </p>
            {areaSqMi != null && (
              <span className="text-[11px] text-midnight-900/50 dark:text-sand-100/50">
                {areaSqMi.toLocaleString()} sq mi
              </span>
            )}
          </div>

          {/* Status */}
          <div className="p-3.5 rounded-2xl bg-midnight-900/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <div className="text-purple-500 mb-1.5">
              <FiAward size={16} />
            </div>
            <p className="text-xs text-midnight-900/50 dark:text-sand-100/50">Classification</p>
            <p className="text-base font-semibold font-display mt-0.5 truncate">
              {isCapital ? 'National Capital' : 'Municipality'}
            </p>
            <span className="text-[11px] text-midnight-900/50 dark:text-sand-100/50">
              {isCapital ? 'Capital city' : 'Major city / settlement'}
            </span>
          </div>
        </div>

        {/* Action Links & Resources */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-black/5 dark:border-white/10 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {websiteUrl && (
              <a
                href={websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-midnight-900/5 dark:bg-white/10 hover:bg-coral-500 hover:text-white font-medium transition-colors"
              >
                <FiGlobe size={13} /> Official City Portal <FiExternalLink size={11} />
              </a>
            )}
            {wikipediaUrl && (
              <a
                href={wikipediaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-midnight-900/5 dark:bg-white/10 hover:bg-midnight-900/10 dark:hover:bg-white/20 font-medium transition-colors"
              >
                <FiBookOpen size={13} /> Wikipedia Article <FiExternalLink size={11} />
              </a>
            )}
            {wikidataUrl && (
              <a
                href={wikidataUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-midnight-900/5 dark:bg-white/10 hover:bg-midnight-900/10 dark:hover:bg-white/20 font-medium transition-colors"
              >
                Wikidata Claims <FiExternalLink size={11} />
              </a>
            )}
          </div>

          <button
            onClick={() => setIsKeyModalOpen(true)}
            className="text-xs text-midnight-900/60 dark:text-sand-100/60 hover:text-coral-500 dark:hover:text-coral-400 inline-flex items-center gap-1 transition-colors"
          >
            <FiKey size={12} />
            {hasNinjaKey ? 'Change API Key' : 'Add API Ninjas Key'}
          </button>
        </div>
      </GlassCard>

      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeySaved={() => {
          if (onRefresh) onRefresh()
        }}
      />
    </>
  )
}
