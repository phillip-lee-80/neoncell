export const PARTNER_RECIPIENT_EMAIL = 'loveforeun@gmail.com'
export const FORMSUBMIT_FORM_URL = `https://formsubmit.co/${PARTNER_RECIPIENT_EMAIL}`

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
  const subject = `[NEON CELL 파트너 상담] ${form.org} (${form.name})`
  const bodyLines = [
    `기관 / 상호명: ${form.org}`,
    `담당자 성함: ${form.name}`,
    `연락처: ${form.phone}`,
    `회신 이메일: ${form.email || ''}`,
    `파트너 유형: ${form.type}`,
    `관심 분야: ${form.interests.join(', ') || 'NEON CELL 토탈 솔루션'}`,
    '',
    '상세 문의 내용:',
    form.message || '(내용 없음)'
  ]
  return `mailto:${PARTNER_RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
}

export function sendPartnerInquiry(form) {
  return new Promise((resolve) => {
    const iframeName = `neoncell_mail_${Date.now()}`
    const iframe = document.createElement('iframe')
    iframe.name = iframeName
    iframe.style.display = 'none'
    document.body.appendChild(iframe)

    const fields = {
      _subject: `[NEON CELL 파트너 상담] ${form.org} (${form.name})`,
      _template: 'table',
      _captcha: 'false',
      _honey: form.botcheck || '',
      _replyto: (form.email || '').trim(),
      기관_상호명: form.org,
      담당자_성함: form.name,
      연락처: form.phone,
      회신_이메일: (form.email || '').trim(),
      파트너_유형: form.type,
      관심_분야: form.interests.join(', ') || 'NEON CELL 토탈 솔루션',
      상세_문의_내용: form.message || '(내용 없음)',
      접수_페이지: typeof window !== 'undefined' ? window.location.href : ''
    }

    const formEl = document.createElement('form')
    formEl.action = FORMSUBMIT_FORM_URL
    formEl.method = 'POST'
    formEl.target = iframeName
    formEl.style.display = 'none'

    Object.entries(fields).forEach(([key, val]) => {
      if (!val && key !== '_honey') return
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = key
      input.value = String(val)
      formEl.appendChild(input)
    })

    document.body.appendChild(formEl)

    let finished = false
    const cleanupAndResolve = () => {
      if (finished) return
      finished = true
      setTimeout(() => {
        formEl.remove()
        iframe.remove()
      }, 600)
      resolve({ ok: true })
    }

    iframe.addEventListener('load', cleanupAndResolve, { once: true })
    setTimeout(cleanupAndResolve, 2500)
    formEl.submit()
  })
}
