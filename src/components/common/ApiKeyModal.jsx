import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiKey, FiX, FiCheck, FiExternalLink, FiInfo } from 'react-icons/fi'
import { getNinjaApiKey, saveNinjaApiKey, getCityNinja } from '../../services/cityNinjaService'

export default function ApiKeyModal({ isOpen, onClose, onKeySaved }) {
  const [apiKey, setApiKey] = useState('')
  const [testStatus, setTestStatus] = useState(null) // null | 'testing' | 'success' | 'error'
  const [testResult, setTestResult] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setApiKey(getNinjaApiKey())
      setTestStatus(null)
      setTestResult(null)
    }
  }, [isOpen])

  async function handleSave() {
    saveNinjaApiKey(apiKey)
    if (onKeySaved) onKeySaved(apiKey)
    onClose()
  }

  async function handleTest() {
    if (!apiKey?.trim()) {
      setTestStatus('error')
      setTestResult('Please enter an API key to test.')
      return
    }

    setTestStatus('testing')
    // Temporarily save to test
    saveNinjaApiKey(apiKey)
    const result = await getCityNinja('San Francisco')
    if (result && result.population) {
      setTestStatus('success')
      setTestResult(`Success! Verified San Francisco: Pop ${result.population.toLocaleString()}, Lat ${result.lat}, Lon ${result.lon}`)
      if (onKeySaved) onKeySaved(apiKey)
    } else {
      setTestStatus('error')
      setTestResult('API request failed. Please check that your key is valid and active on api-ninjas.com.')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-midnight-950/70 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="w-full max-w-lg rounded-3xl bg-sand-50 dark:bg-midnight-900 border border-white/20 dark:border-white/10 shadow-2xl overflow-hidden p-6 text-midnight-900 dark:text-sand-100"
          >
            <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-coral-500/10 text-coral-500 flex items-center justify-center">
                  <FiKey size={18} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">API Ninjas City API</h3>
                  <p className="text-xs text-midnight-900/60 dark:text-sand-100/60">Live City Metrics & Census Data</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 text-midnight-900/60 dark:text-sand-100/60 hover:text-midnight-900 dark:hover:text-sand-100"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div className="p-3.5 rounded-2xl bg-midnight-900/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex gap-2.5 items-start">
                <FiInfo className="text-coral-500 shrink-0 mt-0.5" size={16} />
                <div className="text-xs space-y-1">
                  <p className="font-medium text-midnight-900 dark:text-sand-100">Optional API Key Integration</p>
                  <p className="text-midnight-900/70 dark:text-sand-100/70 leading-relaxed">
                    Wikidata and Wikipedia are fully enabled by default with zero key required. Providing an API Ninjas key connects live census data from <code className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10">api.api-ninjas.com/v1/city</code>.
                  </p>
                  <a
                    href="https://api-ninjas.com/api/city"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-coral-600 dark:text-coral-400 hover:underline pt-1"
                  >
                    Get free API key on API-Ninjas.com <FiExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider text-midnight-900/70 dark:text-sand-100/70">
                  X-Api-Key
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Paste your API Ninjas key here"
                  className="w-full px-4 py-2.5 rounded-xl border border-midnight-900/20 dark:border-white/15 bg-white/70 dark:bg-midnight-950/70 focus:outline-none focus:ring-2 focus:ring-coral-500 text-sm font-mono"
                />
              </div>

              {testStatus && (
                <div
                  className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                    testStatus === 'success'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      : testStatus === 'error'
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                      : 'bg-coral-500/10 text-coral-600 dark:text-coral-400'
                  }`}
                >
                  {testStatus === 'success' && <FiCheck size={14} className="shrink-0" />}
                  <span>{testResult || 'Testing connection...'}</span>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-black/5 dark:border-white/10">
              <button
                type="button"
                onClick={handleTest}
                disabled={testStatus === 'testing'}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-midnight-900/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                {testStatus === 'testing' ? 'Testing...' : 'Test Connection'}
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-coral-500 hover:bg-coral-600 text-white shadow-soft transition-colors"
                >
                  Save & Apply
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
