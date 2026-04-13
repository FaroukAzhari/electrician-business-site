import { FiArrowRight, FiInstagram, FiPhoneCall } from 'react-icons/fi'
import {
  PiLightningABold,
  PiSecurityCameraBold,
  PiSolarPanelBold,
} from 'react-icons/pi'
import { businessInfo } from '../data/businessInfo'

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-18 pt-16 sm:px-6 sm:pt-20 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="reveal space-y-6">
          <p className="inline-flex items-center rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-semibold tracking-[0.15em] text-cyan-200 uppercase">
            Beirut Area Service
          </p>

          <h1 className="text-balance text-4xl leading-tight font-semibold text-white sm:text-5xl">
            {businessInfo.hero.heading}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {businessInfo.hero.subheading}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={businessInfo.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              <FiPhoneCall size={16} />
              Call Now
            </a>
            <a
              href={businessInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-300/60 hover:text-cyan-100"
            >
              <FiInstagram size={16} />
              Contact on Instagram
              <FiArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="reveal reveal-delay-1">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-cyan-400/25 via-sky-400/10 to-emerald-400/25 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/40">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <p className="text-sm font-medium text-slate-200">
                  On-Site Electrical & CCTV Specialist
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="group rounded-2xl border border-slate-700 bg-slate-900 p-4 transition hover:-translate-y-1 hover:border-cyan-300/50">
                  <PiSolarPanelBold className="mx-auto mb-2 text-3xl text-cyan-300 transition group-hover:text-cyan-200" />
                  <p className="text-xs text-slate-300">Solar</p>
                </div>
                <div className="group rounded-2xl border border-slate-700 bg-slate-900 p-4 transition hover:-translate-y-1 hover:border-amber-300/50">
                  <PiLightningABold className="mx-auto mb-2 text-3xl text-amber-300 transition group-hover:text-amber-200" />
                  <p className="text-xs text-slate-300">Panels</p>
                </div>
                <div className="group rounded-2xl border border-slate-700 bg-slate-900 p-4 transition hover:-translate-y-1 hover:border-emerald-300/50">
                  <PiSecurityCameraBold className="mx-auto mb-2 text-3xl text-emerald-300 transition group-hover:text-emerald-200" />
                  <p className="text-xs text-slate-300">CCTV</p>
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3">
                <p className="text-xs tracking-[0.14em] text-slate-400 uppercase">Contact</p>
                <p className="mt-1 text-lg font-semibold text-white">{businessInfo.phoneDisplay}</p>
                <p className="text-sm text-slate-300">{businessInfo.area}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
