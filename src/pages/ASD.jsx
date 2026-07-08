import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { predictASD } from '../api/client'

// Must match ETHNICITY_MAP keys in the backend exactly.
const ETHNICITY_OPTIONS = [
  'hispanic', 'latino', 'native indian', 'others', 'pacifica',
  'white european', 'asian', 'black', 'middle eastern', 'mixed', 'south asian'
]

const QUESTION_KEYS = ['asdQ1','asdQ2','asdQ3','asdQ4','asdQ5','asdQ6','asdQ7','asdQ8','asdQ9','asdQ10']

const initialForm = {
  age_months: '',
  sex: 'm',
  ethnicity: 'white european',
  jaundice: 'no',
  family_mem_with_asd: 'no',
  answers: Array(10).fill(0)
}

export default function ASD() {
  const { t, language } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  function updateAnswer(index, value) {
    const next = [...form.answers]
    next[index] = value
    setForm({ ...form, answers: next })
  }

  async function handleSubmit() {
    setStatus('loading')
    setErrorMsg('')
    try {
      const data = await predictASD({
        answers: form.answers,
        age_months: Number(form.age_months),
        sex: form.sex,
        ethnicity: form.ethnicity,
        jaundice: form.jaundice,
        family_mem_with_asd: form.family_mem_with_asd,
        language
      })
      setResult(data)
      setStatus('done')
    } catch (err) {
      setErrorMsg(err.message)
      setStatus('error')
    }
  }

  function reset() {
    setForm(initialForm)
    setResult(null)
    setStatus('idle')
  }

  const isComplete = form.age_months !== ''

  return (
    <div className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">{t('asdTitle')}</h1>
      <p className="text-sm text-muted mb-8">{t('disclaimer')}</p>

      {status !== 'done' && (
        <div className="bg-white border border-turquoise-light rounded-xl p-6 space-y-6">
          {/* Demographics */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">{t('asdAgeLabel')}</label>
              <input
                type="number"
                min="0"
                value={form.age_months}
                onChange={(e) => setForm({ ...form, age_months: e.target.value })}
                className="w-full border border-turquoise-light rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">{t('asdSexLabel')}</label>
              <select
                value={form.sex}
                onChange={(e) => setForm({ ...form, sex: e.target.value })}
                className="w-full border border-turquoise-light rounded-lg px-3 py-2 text-sm bg-white"
              >
                <option value="m">{t('asdSexMale')}</option>
                <option value="f">{t('asdSexFemale')}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">{t('asdEthnicityLabel')}</label>
            <select
              value={form.ethnicity}
              onChange={(e) => setForm({ ...form, ethnicity: e.target.value })}
              className="w-full border border-turquoise-light rounded-lg px-3 py-2 text-sm bg-white"
            >
              {ETHNICITY_OPTIONS.map((opt) => (
                // value stays the raw dataset key (must match backend's ETHNICITY_MAP exactly);
                // only the displayed label is translated
                <option key={opt} value={opt}>{t(`ethnicity_${opt}`)}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">{t('asdJaundiceLabel')}</label>
              <select
                value={form.jaundice}
                onChange={(e) => setForm({ ...form, jaundice: e.target.value })}
                className="w-full border border-turquoise-light rounded-lg px-3 py-2 text-sm bg-white"
              >
                <option value="no">{t('asdNo')}</option>
                <option value="yes">{t('asdYes')}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">{t('asdFamilyLabel')}</label>
              <select
                value={form.family_mem_with_asd}
                onChange={(e) => setForm({ ...form, family_mem_with_asd: e.target.value })}
                className="w-full border border-turquoise-light rounded-lg px-3 py-2 text-sm bg-white"
              >
                <option value="no">{t('asdNo')}</option>
                <option value="yes">{t('asdYes')}</option>
              </select>
            </div>
          </div>

          {/* Behavioral questions */}
          <div className="border-t border-turquoise-light pt-5">
            <h2 className="text-sm font-semibold text-ink mb-4">{t('asdQuestionsTitle')}</h2>
            <div className="space-y-4">
              {QUESTION_KEYS.map((key, i) => (
                <div key={key} className="flex items-start justify-between gap-4">
                  <p className="text-sm text-ink leading-relaxed">{i + 1}. {t(key)}</p>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateAnswer(i, 1)}
                      className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                        form.answers[i] === 1
                          ? 'bg-turquoise text-white border-turquoise'
                          : 'border-turquoise-light text-muted hover:border-turquoise'
                      }`}
                    >
                      {t('asdYes')}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateAnswer(i, 0)}
                      className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                        form.answers[i] === 0
                          ? 'bg-turquoise text-white border-turquoise'
                          : 'border-turquoise-light text-muted hover:border-turquoise'
                      }`}
                    >
                      {t('asdNo')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!isComplete || status === 'loading'}
            className="w-full bg-turquoise text-white font-medium rounded-lg py-3 disabled:opacity-40 hover:bg-turquoise-dark transition-colors"
          >
            {status === 'loading' ? t('loading') : t('submitButton')}
          </button>

          {status === 'error' && (
            <p className="text-sm text-red-600">{errorMsg || t('errorGeneric')}</p>
          )}
        </div>
      )}

      {status === 'done' && result && (
        <div className="bg-white border border-turquoise-light rounded-xl p-6">
          <h2 className="font-display text-xl font-semibold text-ink mb-4">
            {result.prediction === 'likely_asd' ? t('asdResultLikely') : t('asdResultUnlikely')}
          </h2>

          <div className="flex items-baseline justify-between border-b border-turquoise-light pb-4 mb-4">
            <span className="text-sm text-muted">
              {t('alzConfidence')}: {Math.round(result.confidence * 100)}%
            </span>
          </div>

          <p className="text-sm text-ink leading-relaxed mb-4">{result.guidance}</p>

          {result.top_features && (
            <div className="bg-turquoise-light/50 rounded-lg p-4">
              <p className="text-xs font-medium text-turquoise-dark uppercase tracking-wide mb-1">
                {t('asdTopFeatures')}
              </p>
              <p className="text-sm text-ink">{result.top_features.join(', ')}</p>
            </div>
          )}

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
