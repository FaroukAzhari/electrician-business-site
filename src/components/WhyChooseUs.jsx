import { FiCheckCircle } from 'react-icons/fi'
import { trustPoints } from '../data/services'

function WhyChooseUs() {
  return (
    <section id="why-us" className="px-4 py-18 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-9">
        <div className="reveal mb-8 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-cyan-300 uppercase">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Built on trust, speed, and quality workmanship
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {trustPoints.map((point, index) => (
            <article
              key={point.title}
              className="reveal flex gap-3 rounded-2xl border border-slate-700 bg-slate-950/60 p-4 transition hover:border-cyan-300/40"
              style={{ animationDelay: `${index * 80 + 110}ms` }}
            >
              <FiCheckCircle className="mt-1 shrink-0 text-cyan-300" size={20} />
              <div>
                <h3 className="font-semibold text-white">{point.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{point.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
