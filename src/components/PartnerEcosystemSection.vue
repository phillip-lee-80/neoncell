<template>
  <section id="partner" class="section page-section">
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          PARTNERS · B2B NETWORK &amp; ACADEMY
        </div>
        <h1 class="section-title">
          전국 <span class="gradient-text">30+ 파트너 병·의원</span>과 함께하는<br />
          턴키(Turnkey) 재생 플랫폼
        </h1>
        <p class="section-desc">
          특허 41건 · 매출 31.9배 성장의 <strong>주식회사 에스티원(ST1)</strong>이
          원천기술 공급부터 진단 연계, 아카데미 교육, 원내 마케팅까지 전 과정을 동행합니다.
        </p>
      </div>

      <div class="partner-layout">
        <!-- Left: 3-Step Hospital Turnkey Model -->
        <div style="display: flex; flex-direction: column; gap: 20px;">
          <div v-for="step in partnerSteps" :key="step.num" class="glass-card" style="padding: 30px;">
            <div style="display: flex; gap: 18px; align-items: flex-start;">
              <div class="partner-num">{{ step.num }}</div>
              <div>
                <h3 style="font-size: 1.24rem; margin-bottom: 8px;">{{ step.title }}</h3>
                <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.72;">
                  {{ step.desc }}
                </p>
              </div>
            </div>
          </div>

          <div class="glass-card st1-stats-strip">
            <div>
              <div class="st1-stat-val">41건</div>
              <div class="st1-stat-lbl">특허 출원·등록</div>
            </div>
            <div>
              <div class="st1-stat-val">31.9배</div>
              <div class="st1-stat-lbl">매출 성장 (23~25)</div>
            </div>
            <div>
              <div class="st1-stat-val">31억원</div>
              <div class="st1-stat-lbl">Pre-A 투자유치</div>
            </div>
          </div>
        </div>

        <!-- Right: Interactive Consultation Form -->
        <div class="glass-card card-pad">
          <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--neon-cyan); letter-spacing: 0.14em;">
            PARTNERSHIP &amp; DEMO REQUEST
          </div>
          <h3 style="font-size: 1.5rem; margin: 6px 0 10px;">NEON CELL 도입 · 제휴 상담 신청</h3>
          <p style="font-size: 0.98rem; color: var(--text-secondary); margin-bottom: 26px;">
            병·의원, 한방병원, 에스테틱 샵, 대리점 및 아카데미 문의를 남겨주시면
            ST1 전담 컨설턴트가 맞춤형 제안서와 데모 일정을 안내해 드립니다.
          </p>

          <form v-if="!submitted" @submit.prevent="submitForm" class="form-grid">
            <input v-model="form.botcheck" type="text" name="_honey" tabindex="-1" autocomplete="off" style="display: none;" />

            <div class="form-field">
              <label class="form-label">기관 / 상호명 *</label>
              <input v-model="form.org" type="text" class="form-input" placeholder="예: 명가 한방병원 / OO클리닉" required />
            </div>

            <div class="form-field">
              <label class="form-label">담당자 성함 *</label>
              <input v-model="form.name" type="text" class="form-input" placeholder="성함 및 직함" required />
            </div>

            <div class="form-field">
              <label class="form-label">연락처 *</label>
              <input
                :value="form.phone"
                type="tel"
                inputmode="numeric"
                maxlength="13"
                class="form-input"
                placeholder="숫자만 입력 (예: 01012345678)"
                required
                @input="onPhoneInput"
              />
            </div>

            <div class="form-field">
              <label class="form-label">회신 이메일 *</label>
              <input v-model="form.email" type="email" class="form-input" placeholder="name@clinic.com" required />
            </div>

            <div class="form-field full">
              <label class="form-label">파트너 유형</label>
              <select v-model="form.type" class="form-select">
                <option value="병·의원 / 한방병원">병·의원 / 한방병원</option>
                <option value="피부·에스테틱 관리샵">피부·에스테틱 관리샵</option>
                <option value="지역 총판 / 유통 파트너">지역 총판 / 유통 파트너</option>
                <option value="VIP 프로그램 / 제품 문의">VIP 프로그램 / 제품 문의</option>
              </select>
            </div>

            <div class="form-field full">
              <label class="form-label">관심 분야 (복수 선택 가능)</label>
              <div class="chip-select-wrap">
                <button
                  v-for="interest in interestOptions"
                  :key="interest"
                  type="button"
                  class="chip-toggle"
                  :class="{ selected: form.interests.includes(interest) }"
                  @click="toggleInterest(interest)"
                >
                  {{ interest }}
                </button>
              </div>
            </div>

            <div class="form-field full">
              <label class="form-label">상세 문의 내용</label>
              <textarea
                v-model="form.message"
                rows="3"
                class="form-textarea"
                placeholder="보유 장비 연계, 데모 시연 요청, 아카데미 일정 등 궁금한 내용을 남겨주세요."
              ></textarea>
            </div>

            <div v-if="sendError" class="form-field full">
              <div class="error-banner">
                <div>{{ sendError }}</div>
                <a :href="mailtoHref" class="btn btn-secondary btn-sm" style="margin-top: 10px;">
                  메일 앱으로 직접 발송하기 ({{ recipientEmail }})
                </a>
              </div>
            </div>

            <div class="form-field full" style="margin-top: 8px;">
              <button type="submit" class="btn btn-primary" style="width: 100%;" :disabled="isSending">
                {{ isSending ? '전송 중입니다...' : 'NEON CELL 맞춤 제안서 요청하기' }}
              </button>
            </div>
          </form>

          <div v-else class="success-panel">
            <div style="font-size: 2.2rem; color: var(--neon-cyan); margin-bottom: 10px;">✦</div>
            <h4 style="font-size: 1.35rem; margin-bottom: 10px;">제안서 요청 메일이 발송되었습니다</h4>
            <p style="font-size: 1rem; color: var(--text-secondary); margin-bottom: 16px;">
              <strong>{{ form.org }}</strong> ({{ form.name }}) 담당자님,
              선택하신 <strong>{{ form.interests.join(', ') || 'NEON CELL 토탈 솔루션' }}</strong> 문의 내역이
              ST1 담당 메일(<strong>{{ recipientEmail }}</strong>)로 전송되었습니다.
            </p>
            <div class="activation-note">
              최초 1회 수신 시 <strong>{{ recipientEmail }}</strong> 메일함(또는 스팸함)에 도착한 FormSubmit
              <strong>Activate Form</strong> 버튼을 한 번 클릭하셔야 이후 메일이 정상 수신됩니다.
              <div style="margin-top: 8px;">
                <a :href="mailtoHref" style="color: var(--neon-cyan); text-decoration: underline;">
                  이메일 앱으로 직접 열기 ({{ recipientEmail }})
                </a>
              </div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" style="margin-top: 16px;" @click="resetForm">
              추가 문의 작성하기
            </button>
          </div>
        </div>
      </div>

      <!-- B2B Expansion Programs (Moved from CareLineup) -->
      <div style="margin-top: 44px;">
        <div class="eyebrow" style="margin-bottom: 16px;">
          <span class="eyebrow-dot"></span>
          CLINIC &amp; AESTHETIC EXPANSION PROGRAMS
        </div>
        <div class="three-col-grid">
          <div v-for="prog in expansionPrograms" :key="prog.category" class="glass-card" style="padding: 30px;">
            <div style="font-size: 1.85rem; color: var(--neon-cyan); margin-bottom: 12px;">{{ prog.icon }}</div>
            <h3 style="font-size: 1.24rem; margin-bottom: 16px;">{{ prog.category }}</h3>
            <ul class="partner-bullet-list">
              <li v-for="item in prog.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { partnerSteps, expansionPrograms } from '../data/neonCellData'
import { PARTNER_RECIPIENT_EMAIL, formatPhoneNumber, buildMailtoHref, sendPartnerInquiry } from '../utils/mailService'

const emit = defineEmits(['notify'])
const recipientEmail = PARTNER_RECIPIENT_EMAIL

const interestOptions = [
  '아티셀(ARTICEL) 스킨 리커버리 입점',
  '와튼젤리 고순도 엑소좀',
  '더셀젯(니들프리 인젝터)',
  '더마핑크 멜라닌케어',
  '위너스템셀 · 락토W',
  '뉴로브레인 · 다이나믹 밸런스',
  '교육 아카데미 · 자격증'
]

const form = reactive({
  org: '',
  name: '',
  phone: '',
  email: '',
  type: '병·의원 / 한방병원',
  interests: ['와튼젤리 고순도 엑소좀', '더셀젯(니들프리 인젝터)'],
  message: '',
  botcheck: ''
})

const submitted = ref(false)
const isSending = ref(false)
const sendError = ref('')
const mailtoHref = computed(() => buildMailtoHref(form))

const onPhoneInput = (e) => {
  const formatted = formatPhoneNumber(e.target.value)
  form.phone = formatted
  e.target.value = formatted
}

const toggleInterest = (item) => {
  const idx = form.interests.indexOf(item)
  if (idx >= 0) form.interests.splice(idx, 1)
  else form.interests.push(item)
}

const submitForm = async () => {
  if (isSending.value) return
  isSending.value = true
  sendError.value = ''

  try {
    await sendPartnerInquiry(form)
    submitted.value = true
    emit('notify', `${recipientEmail}로 맞춤 제안서 요청이 전송되었습니다.`)
  } catch (err) {
    sendError.value =
      '메일 서버 연결 중 오류가 발생했습니다. 아래 버튼으로 메일 앱에서 직접 발송해 주세요.'
  } finally {
    isSending.value = false
  }
}

const resetForm = () => {
  form.org = ''
  form.name = ''
  form.phone = ''
  form.email = ''
  form.message = ''
  form.botcheck = ''
  sendError.value = ''
  submitted.value = false
}
</script>

<style scoped>
.partner-num {
  font-family: var(--font-mono);
  font-size: 1.1rem;
  font-weight: 800;
  color: #041017;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-violet));
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.st1-stats-strip {
  padding: 26px 28px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  text-align: center;
}

.st1-stat-val {
  font-family: var(--font-mono);
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--neon-cyan);
}

.st1-stat-lbl {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-top: 6px;
}

.success-panel {
  padding: 40px 24px;
  text-align: center;
  border-radius: 18px;
  background: rgba(0, 240, 216, 0.07);
  border: 1px solid rgba(0, 240, 216, 0.3);
}

.error-banner {
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 77, 141, 0.12);
  border: 1px solid rgba(255, 77, 141, 0.36);
  color: #ffb3cd;
  font-size: 0.9rem;
  line-height: 1.6;
}

.activation-note {
  padding: 12px 16px;
  border-radius: 12px;
  background: rgba(123, 97, 255, 0.14);
  border: 1px solid rgba(123, 97, 255, 0.38);
  color: #e4dcff;
  font-size: 0.88rem;
  line-height: 1.6;
  text-align: left;
}

.partner-bullet-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.partner-bullet-list li {
  position: relative;
  padding-left: 16px;
  font-size: 0.96rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.partner-bullet-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--neon-cyan);
  font-weight: 800;
}
</style>
