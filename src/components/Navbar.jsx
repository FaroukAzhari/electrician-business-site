import { useState } from 'react'
import { HiBars3BottomRight, HiOutlineXMark } from 'react-icons/hi2'
import { businessInfo } from '../data/businessInfo'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="text-base font-semibold tracking-wide text-white transition hover:text-cyan-300"
        >
          {businessInfo.stylizedName}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {businessInfo.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={businessInfo.phoneHref}
          className="hidden rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-cyan-400/20 md:inline-flex"
        >
          Call Now
        </a>

        <button
          type="button"
          className="inline-flex rounded-md p-2 text-slate-200 transition hover:bg-slate-800 md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <HiOutlineXMark size={22} /> : <HiBars3BottomRight size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-slate-800 bg-slate-950 md:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col px-4 py-3 sm:px-6">
            {businessInfo.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2 text-sm text-slate-200 transition hover:bg-slate-800/70"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a
              href={businessInfo.phoneHref}
              className="mt-2 rounded-md bg-cyan-500 px-3 py-2 text-center text-sm font-semibold text-slate-950"
              onClick={closeMenu}
            >
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
