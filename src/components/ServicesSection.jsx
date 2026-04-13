import ServiceCard from './ServiceCard'
import { services } from '../data/services'

function ServicesSection() {
  return (
    <section id="services" className="px-4 py-18 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="reveal mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-cyan-300 uppercase">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Practical solutions for electrical and surveillance needs
          </h2>
          <p className="mt-4 text-slate-300">
            From daily maintenance to complete installations, every service is delivered with safety, precision, and professional finishing.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
