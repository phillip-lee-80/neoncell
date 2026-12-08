export const PARTNER_RECIPIENT_EMAIL = 'loveforeun@gmail.com'
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${PARTNER_RECIPIENT_EMAIL}`

export function buildMailtoHref(form) {
  const subject = `[NEON CELL 파트너 상담] ${form.org} (${form.name})`
  const bodyLines = [
    `기관 / 상호명: ${form.org}`,
    `담당자 성함: ${form.name}`,
    `연락처: ${form.phone}`,
    `회신 이메일: ${form.email || '미입력'}`,
    `파트너 유형: ${form.type}`,
    `관심 분야: ${form.interests.join(', ') || 'NEON CELL 토탈 솔루션'}`,
    '',
    '상세 문의 내용:',
    form.message || '(내용 없음)'
  ]
  return `mailto:${PARTNER_RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
}

export async function sendPartnerInquiry(form) {
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    throw new Error('FILE_PROTOCOL')
  }

  const payload = {
    _subject: `[NEON CELL 파트너 상담] ${form.org} (${form.name})`,
    _template: 'table',
    _captcha: 'false',
    _honey: form.botcheck || '',
    기관_상호명: form.org,
    담당자_성함: form.name,
    연락처: form.phone,
    이메일: form.email || '미입력',
    파트너_유형: form.type,
    관심_분야: form.interests.join(', ') || 'NEON CELL 토탈 솔루션',
    상세_문의_내용: form.message || '(내용 없음)',
    접수_페이지: typeof window !== 'undefined' ? window.location.href : ''
  }

  if (form.email && form.email.trim()) {
    payload._replyto = form.email.trim()
  }

  const res = await fetch(FORMSUBMIT_AJAX_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(payload)
  })

  const data = await res.json().catch(() => ({}))
  const ok = res.ok && (data.success === true || data.success === 'true' || data.ok === true)

  if (!ok) {
    throw new Error(data.message || 'MAIL_SEND_FAILED')
  }

  const needsActivation = typeof data.message === 'string' && /activat/i.test(data.message)
  return { needsActivation, rawMessage: data.message || '' }
}
