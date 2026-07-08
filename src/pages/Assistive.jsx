import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { predictIntent } from '../api/client'

export default function Assistive() {
  const { t, language } = useLanguage()
  const [text, setText] = useState('')
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  // The intent model was only trained on English and Uzbek phrases.
  // If the UI is set to Russian, we still send "en" to the backend -
  // sending "ru" would silently skip the Uzbek-mapping check and treat
  // Russian text as if it were English, giving meaningless predictions.
  const modelLanguage = language === 'uz' ? 'uz' : 'en'

  async function handleSubmit() {
    if (!text.trim()) return
    setStatus('loading')
    setErrorMsg('')
    try {
      const data = await predictIntent(text.trim(), modelLanguage)
      if (data.error) {
        setErrorMsg(data.detail || t('errorGeneric'))
        setStatus('error')
        return
      }
      setResult(data)
      setStatus('done')
    } catch (err) {
      setErrorMsg(err.message)
      setStatus('error')
    }
  }

  function reset() {
    setText('')
    setResult(null)
    setStatus('idle')
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">{t('assistiveTitle')}</h1>
      <p className="text-sm text-muted mb-8">{t('disclaimer')}</p>

      <div className="bg-white border border-turquoise-light rounded-xl p-6">
        <label className="block text-sm font-medium text-ink mb-1.5">
          {t('assistiveInputLabel')}
        </label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder={t('assistivePlaceholder')}
          className="w-full border border-turquoise-light rounded-lg px-3 py-2.5 text-sm mb-2"
        />

        <p className="text-xs text-muted mb-4">{t('assistiveLanguageNote')}</p>

        <button
          onClick={handleSubmit}
          disabled={!text.trim() || status === 'loading'}
          className="w-full bg-turquoise text-white font-medium rounded-lg py-3 disabled:opacity-40 hover:bg-turquoise-dark transition-colors"
        >
          {status === 'loading' ? t('loading') : t('submitButton')}
        </button>

        {status === 'error' && (
          <p className="mt-3 text-sm text-red-600">{errorMsg}</p>
        )}

        {status === 'done' && result && (
          <div className="mt-5 border-t border-turquoise-light pt-5">
            <div className="mb-4">
              <p className="text-xs font-medium text-muted uppercase tracking-wide mb-1">
                {t('assistiveIntentLabel')}
              </p>
              <p className="text-sm text-ink">{t(`intent_${result.intent}`)}</p>
            </div>

            <div className="bg-turquoise-light/50 rounded-lg p-4">
              <p className="text-xs font-medium text-turquoise-dark uppercase tracking-wide mb-1">
                {t('assistiveResponseLabel')}
              </p>
              <p className="text-base text-ink font-medium">{result.response_phrase}</p>
            </div>

            <button
              onClick={reset}
              className="mt-4 text-sm font-medium text-turquoise hover:underline"
            >
              {t('tryAgain')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
