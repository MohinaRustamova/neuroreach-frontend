import { NavLink } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { supportedLanguages } from '../i18n/translations'

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-turquoise' : 'text-muted hover:text-ink'
    }`

  return (
    <header className="border-b border-turquoise-light bg-paper/95 backdrop-blur sticky top-0 z-10">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <NavLink to="/" className="font-display text-lg font-semibold text-ink">
          {t('siteName')}
        </NavLink>

        <div className="flex items-center gap-6">
          <NavLink to="/alzheimer" className={linkClass}>{t('navAlzheimer')}</NavLink>
          <NavLink to="/asd" className={linkClass}>{t('navASD')}</NavLink>
          <NavLink to="/assistive" className={linkClass}>{t('navAssistive')}</NavLink>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select language"
            className="text-sm border border-turquoise-light rounded-md px-2 py-1.5 bg-white text-ink cursor-pointer"
          >
            {supportedLanguages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>
      </nav>
    </header>
  )
}
