import { FiInstagram, FiPhoneCall } from 'react-icons/fi'
import { businessInfo } from '../data/businessInfo'

function Footer() {
  return (
    <footer className="border-t border-slate-800/80 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-white">⚡️ {businessInfo.name} ⚡️</p>
          <p className="text-sm text-slate-400">{businessInfo.tagline}</p>
        </div>
        <div className="flex items-center gap-5 text-sm text-slate-300">
          <a
            href={businessInfo.phoneHref}
            className="inline-flex items-center gap-2 transition hover:text-cyan-200"
          >
            <FiPhoneCall size={15} />
            {businessInfo.phoneDisplay}
          </a>
          <a
            href={businessInfo.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-cyan-200"
            aria-label="Instagram"
          >
            <FiInstagram size={16} />
            Instagram
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
