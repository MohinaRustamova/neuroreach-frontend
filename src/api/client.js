// Points at your local FastAPI server. Change this when you deploy to production.
const API_BASE = 'https://raraavis06-neuroreachv2.hf.space'

async function handleResponse(res) {
  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.detail || data.error || 'Request failed')
  }
  return data
}

export async function predictAlzheimer(file) {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(`${API_BASE}/predict/alzheimer`, {
    method: 'POST',
    body: formData
    // No Content-Type header - the browser sets the correct multipart boundary itself
  })
  return handleResponse(res)
}

export async function predictASD(payload) {
  // payload: { answers, age_months, sex, ethnicity, jaundice, family_mem_with_asd, language }
  const res = await fetch(`${API_BASE}/predict/asd`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handleResponse(res)
}

export async function predictIntent(text, language) {
  const res = await fetch(`${API_BASE}/predict/intent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language })
  })
  return handleResponse(res)
}

export async function checkHealth() {
  const res = await fetch(`${API_BASE}/health`)
  return handleResponse(res)
}
