import { FiInstagram, FiMapPin, FiPhoneCall } from 'react-icons/fi'
import { businessInfo } from '../data/businessInfo'

function ContactSection() {
  return (
    <section id="contact" className="px-4 py-18 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="reveal overflow-hidden rounded-3xl border border-cyan-300/25 bg-gradient-to-br from-cyan-500/12 via-slate-900 to-slate-900 p-6 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-cyan-300 uppercase">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Need electrical or CCTV work in Beirut?
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Reach out directly for quick support and professional service.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/60 p-4">
              <p className="text-xs tracking-[0.14em] text-slate-400 uppercase">Phone</p>
              <p className="mt-2 text-xl font-semibold text-white">{businessInfo.phoneDisplay}</p>
            </div>
            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/60 p-4">
              <p className="text-xs tracking-[0.14em] text-slate-400 uppercase">Operating Area</p>
              <p className="mt-2 text-xl font-semibold text-white">{businessInfo.area}</p>
            </div>
            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/60 p-4">
              <p className="text-xs tracking-[0.14em] text-slate-400 uppercase">Instagram</p>
              <p className="mt-2 text-base font-semibold text-white">@azhari_electric.lb</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={businessInfo.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              <FiPhoneCall size={16} />
              Call {businessInfo.phoneDisplay}
            </a>
            <a
              href={businessInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-300/60 hover:text-cyan-100"
            >
              <FiInstagram size={16} />
              Contact on Instagram
            </a>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 text-sm text-slate-300">
            <FiMapPin size={15} />
            Serving {businessInfo.area}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
