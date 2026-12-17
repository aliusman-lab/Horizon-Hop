import { FiCompass, FiGithub, FiInstagram, FiTwitter } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-midnight-900/10 dark:border-white/10 bg-sand-100/60 dark:bg-midnight-900/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-semibold mb-3">
            <span className="h-8 w-8 rounded-full bg-sunset-gradient flex items-center justify-center text-white">
              <FiCompass size={16} />
            </span>
            HorizonHop
          </div>
          <p className="text-sm text-midnight-900/60 dark:text-sand-100/60 max-w-xs">
            Every essential detail for your next trip — weather, maps, culture, and things to do — in one calm place.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">About</h4>
          <ul className="space-y-2 text-sm text-midnight-900/60 dark:text-sand-100/60">
            <li>Our story</li>
            <li>How it works</li>
            <li>Data sources</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Contact</h4>
          <ul className="space-y-2 text-sm text-midnight-900/60 dark:text-sand-100/60">
            <li>hello@horizonhop.app</li>
            <li>Support center</li>
            <li>Partnerships</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Follow along</h4>
          <div className="flex gap-3">
            {[FiInstagram, FiTwitter, FiGithub].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="h-9 w-9 rounded-full border border-midnight-900/10 dark:border-white/15 flex items-center justify-center hover:bg-coral-500 hover:text-white hover:border-coral-500 transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-midnight-900/10 dark:border-white/10 py-5 text-center text-xs text-midnight-900/50 dark:text-sand-100/50">
        © {new Date().getFullYear()} HorizonHop. Built for wandering minds.
      </div>
    </footer>
  )
}
