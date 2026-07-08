import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

const modules = [
  { path: '/alzheimer', titleKey: 'navAlzheimer', descKey: 'moduleAlzheimerDesc' },
  { path: '/asd', titleKey: 'navASD', descKey: 'moduleASDDesc' },
  { path: '/assistive', titleKey: 'navAssistive', descKey: 'moduleAssistiveDesc' }
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <div className="max-w-5xl mx-auto px-6">
      <section className="py-20 md:py-28 border-b border-turquoise-light">
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink max-w-2xl leading-tight">
          {t('heroTitle')}
        </h1>
        <p className="mt-5 text-lg text-muted max-w-xl leading-relaxed">
          {t('heroSubtitle')}
        </p>
      </section>

      <section className="py-16 grid gap-6 md:grid-cols-3">
        {modules.map((m) => (
          <Link
            key={m.path}
            to={m.path}
            className="group border border-turquoise-light rounded-xl p-6 bg-white hover:border-turquoise transition-colors flex flex-col"
          >
            <h2 className="font-display text-xl font-semibold text-ink mb-2">
              {t(m.titleKey)}
            </h2>
            <p className="text-sm text-muted leading-relaxed flex-1">
              {t(m.descKey)}
            </p>
            <span className="mt-4 text-sm font-medium text-turquoise group-hover:underline">
              {t('startButton')} →
            </span>
          </Link>
        ))}
      </section>
    </div>
  )
}
