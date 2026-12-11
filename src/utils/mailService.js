export const PARTNER_RECIPIENT_EMAIL = 'loveforeun@gmail.com'
const WEB3FORMS_API_URL = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = '6b578fdc-0e2f-4e3c-b74d-ebdbf8e91439'

export function formatPhoneNumber(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  if (!digits) return ''

  // Seoul 02 (up to 10 digits: 02-XXX-XXXX or 02-XXXX-XXXX)
  if (digits.startsWith('02')) {
    const d = digits.slice(0, 10)
    if (d.length <= 2) return d
    if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`
    if (d.length <= 9) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`
    return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6)}`
  }

  // Representative 15xx / 16xx / 18xx (up to 8 digits: XXXX-XXXX)
  if (digits.startsWith('1')) {
    const d = digits.slice(0, 8)
    if (d.length <= 4) return d
    return `${d.slice(0, 4)}-${d.slice(4)}`
  }

  // Mobile 010/01x & regional 03x~07x (up to 11 digits)
  const d = digits.slice(0, 11)
  if (d.length <= 3) return d
  if (d.length <= 6) return `${d.slice(0, 3)}-${d.slice(3)}`
  if (d.length <= 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`
}

export function buildMailtoHref(form) {
  const subject = `[SUPER CELL 파트너 상담] ${form.org} (${form.name})`
  const bodyLines = [
    `기관 / 상호명: ${form.org}`,
    `담당자 성함: ${form.name}`,
    `연락처: ${form.phone}`,
    `회신 이메일: ${form.email || ''}`,
    `파트너 유형: ${form.type}`,
    `관심 분야: ${form.interests.join(', ') || 'SUPER CELL 토탈 솔루션'}`,
    '',
    '상세 문의 내용:',
    form.message || '(내용 없음)'
  ]
  return `mailto:${PARTNER_RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
}

export async function sendPartnerInquiry(form) {
  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `[SUPER CELL 파트너 상담] ${form.org} (${form.name})`,
    from_name: 'SUPER CELL 파트너 상담',
    replyto: (form.email || '').trim(),
    botcheck: Boolean(form.botcheck),
    기관_상호명: form.org,
    담당자_성함: form.name,
    연락처: form.phone,
    이메일: (form.email || '').trim(),
    파트너_유형: form.type,
    관심_분야: form.interests.join(', ') || 'SUPER CELL 토탈 솔루션',
    상세_문의_내용: form.message || '(내용 없음)',
    접수_페이지: typeof window !== 'undefined' ? window.location.href : ''
  }

  const res = await fetch(WEB3FORMS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(payload)
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'MAIL_SEND_FAILED')
  }

  return data
}
