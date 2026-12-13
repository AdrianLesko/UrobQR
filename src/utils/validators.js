

export const MAX_FILE_SIZE = 5 * 1024 * 1024
export const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'image/png',
  'image/webp',
  'image/jpeg'
]

export function normalizeUrl (rawInput = '') {
  const trimmed = rawInput.trim()

  if (!trimmed) {
    return {valid: false, value: '', error: null}
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

  try {
    const parsed = new URL(candidate)
    const isHttp = parsed.protocol === 'http:' || parsed.protocol === 'https:'
    if (!isHttp || !parsed.hostname.includes('.')) {
      return {valid: false, value: '', error: 'Zadaj platnú webovú adresu'}
    }
    return { valid: true, value: parsed.href, error: null }
  } catch {
    return { valid: false, value: '', error: 'Zadaj platnú webovú adresu'}
  }
}

export function validateFile (file) {

  if (!file) {
    return {valid: false, error: 'Prilož súbor.'}
  }

  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'Súbor je príliš veľký. Maximalna veľkosť je 5MB.'}
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return { valid: false, error: 'Nepodporovaný formát. Podporované formáty: [PDF, PNG, JPEG, WEBP].' }
  }

  return {valid: true, error: null}
}