function ServiceCard({ service, index }) {
  const Icon = service.icon
  const isArabic = service.lang === 'ar'

  return (
    <article
      className="reveal group rounded-2xl border border-slate-700/80 bg-slate-900/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-slate-900"
      style={{ animationDelay: `${index * 80 + 90}ms` }}
    >
      <div className="mb-4 inline-flex rounded-xl border border-cyan-300/25 bg-cyan-300/10 p-3 text-cyan-200">
        <Icon size={22} />
      </div>
      <h3
        className={`mb-2 text-lg font-semibold text-white ${isArabic ? 'font-arabic' : ''}`}
        lang={isArabic ? 'ar' : undefined}
        dir={isArabic ? 'rtl' : undefined}
      >
        {service.title}
      </h3>
      <p
        className={`leading-relaxed text-slate-300 ${isArabic ? 'font-arabic text-[0.96rem]' : 'text-sm'}`}
        lang={isArabic ? 'ar' : undefined}
        dir={isArabic ? 'rtl' : undefined}
      >
        {service.description}
      </p>
    </article>
  )
}

export default ServiceCard
