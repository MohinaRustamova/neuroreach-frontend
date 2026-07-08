import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { predictAlzheimer } from '../api/client'

// Maps the backend's raw clinical labels to a short key used to look up
// the localized label/summary in translations.js (e.g. alzLabel_MCI, alzSummary_MCI)
const PREDICTION_KEY_MAP = {
  'CN (Normal)': 'CN',
  'MCI': 'MCI',
  'AD (Alzheimers)': 'AD'
}

export default function Alzheimer() {
  const { t } = useLanguage()
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | done | error
  const [result, setResult] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit() {
    if (!file) return
    setStatus('loading')
    setErrorMsg('')
    try {
      const data = await predictAlzheimer(file)
      setResult(data)
      setStatus('done')
    } catch (err) {
      setErrorMsg(err.message)
      setStatus('error')
    }
  }

  function reset() {
    setFile(null)
    setResult(null)
    setStatus('idle')
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">{t('alzTitle')}</h1>
      <p className="text-sm text-muted mb-8">{t('disclaimer')}</p>

      {status !== 'done' && (
        <div className="bg-white border border-turquoise-light rounded-xl p-6">
          <label className="block text-sm font-medium text-ink mb-3">
            {t('alzUploadLabel')}
          </label>

          <label className="flex items-center justify-between border border-dashed border-turquoise rounded-lg px-4 py-3 cursor-pointer hover:bg-turquoise-light/40 transition-colors">
            <span className="text-sm text-muted truncate">
              {file ? file.name : t('alzNoFile')}
            </span>
            <span className="text-sm font-medium text-turquoise whitespace-nowrap ml-4">
              {t('alzChooseFile')}
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={(e) => setFile(e.target.files[0] || null)}
            />
          </label>

          <button
            onClick={handleSubmit}
            disabled={!file || status === 'loading'}
            className="mt-5 w-full bg-turquoise text-white font-medium rounded-lg py-3 disabled:opacity-40 hover:bg-turquoise-dark transition-colors"
          >
            {status === 'loading' ? t('loading') : t('submitButton')}
          </button>

          {status === 'error' && (
            <p className="mt-3 text-sm text-red-600">{errorMsg || t('errorGeneric')}</p>
          )}
        </div>
      )}

      {status === 'done' && result && (
        <div className="bg-white border border-turquoise-light rounded-xl p-6">
          <h2 className="font-display text-xl font-semibold text-ink mb-4">
            {t('alzResultTitle')}
          </h2>

          <div className="flex items-baseline justify-between border-b border-turquoise-light pb-4 mb-4">
            <span className="text-2xl font-semibold text-turquoise-dark">
              {t(`alzLabel_${PREDICTION_KEY_MAP[result.prediction] || result.prediction}`)}
            </span>
            <span className="text-sm text-muted">
              {t('alzConfidence')}: {Math.round(result.confidence * 100)}%
            </span>
          </div>

          <p className="text-sm text-ink leading-relaxed mb-4">
            {t(`alzSummary_${PREDICTION_KEY_MAP[result.prediction] || result.prediction}`)}
          </p>

          <div className="bg-turquoise-light/50 rounded-lg p-4">
            <p className="text-xs font-medium text-turquoise-dark uppercase tracking-wide mb-1">
              {t('alzRecommendation')}
            </p>
            <p className="text-sm text-ink">{t('alzRecommendationText')}</p>
          </div>

          <button
            onClick={reset}
            className="mt-6 text-sm font-medium text-turquoise hover:underline"
          >
            {t('tryAgain')}
          </button>
        </div>
      )}
    </div>
  )
}
