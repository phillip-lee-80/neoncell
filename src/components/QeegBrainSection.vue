<template>
  <section id="qeeg" class="section">
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          BRAIN MAPPING &amp; AI DIAGNOSTICS · QEEG-32FX
        </div>
        <h2 class="section-title">
          MRI·CT로 보이지 않는 뇌의 조기 신호,<br />
          <span class="gradient-text">디지털·정량화 뇌파검사 32FX</span>
        </h2>
        <p class="section-desc">
          각성 뇌파·광자극(PS)·과호흡(HV) 검사부터 2D/3D 브레인 맵핑 및 AI 임상 요약 리포트까지 한 대로 완성하는
          <strong>건강보험 급여 적용 하이브리드 뇌파 진단 시스템</strong>입니다.
        </p>
        <div class="qeeg-cert-row">
          <span class="cert-chip">KFDA 의료기기 인증 (제인 16-4863호)</span>
          <span class="cert-chip">GMP · ISO 13485</span>
          <span class="cert-chip violet">대한신경과의사회 · 서울대병원 임상협약</span>
          <span class="cert-chip">건강보험 요양급여 적용</span>
        </div>
      </div>

      <!-- Interactive 4-Step One-Stop Workflow + Brainwave Frequency Visual -->
      <div class="sim-grid" style="margin-bottom: 32px;">
        <div class="glass-card card-pad">
          <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--neon-cyan); letter-spacing: 0.14em;">
            ONE-STOP INSURANCE PROTOCOL
          </div>
          <h3 style="font-size: 1.38rem; margin: 4px 0 18px;">32FX 한 대로 끝내는 4단계 뇌파 검사</h3>

          <div class="qeeg-tab-grid">
            <button
              v-for="(tab, key) in qeegWorkflowTabs"
              :key="key"
              type="button"
              class="mode-btn"
              :class="{ active: activeStep === key }"
              @click="activeStep = key"
            >
              <div style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 700; color: var(--neon-cyan);">{{ tab.code }}</div>
              <div style="font-weight: 800; font-size: 1.04rem; margin-top: 2px;">{{ tab.label }}</div>
            </button>
          </div>

          <div class="qeeg-detail-box">
            <div style="font-weight: 800; font-size: 1.15rem; color: var(--text-primary); margin-bottom: 8px;">
              {{ currentStep.title }}
            </div>
            <p style="font-size: 0.96rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 14px;">
              {{ currentStep.desc }}
            </p>
            <ul class="qeeg-check-list">
              <li v-for="pt in currentStep.points" :key="pt">
                <span style="color: var(--neon-cyan); font-weight: 800;">✓</span>
                <span>{{ pt }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right: 4-Band Brainwave Frequency + Core Hardware Specs -->
        <div class="glass-card card-pad" style="display: flex; flex-direction: column; justify-content: space-between; gap: 22px;">
          <div>
            <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--neon-cyan); letter-spacing: 0.14em;">
              QUANTITATIVE SPECTRUM ANALYSIS
            </div>
            <h3 style="font-size: 1.38rem; margin: 4px 0 18px;">주파수 대역별 정량 브레인 맵핑</h3>

            <div class="wave-bars">
              <div v-for="w in brainWaves" :key="w.name" class="wave-item">
                <div class="wave-header">
                  <span><strong :style="{ color: w.color }">{{ w.name }}</strong> · {{ w.role }}</span>
                  <strong class="wave-hz">{{ w.hz }}</strong>
                </div>
                <div class="wave-track">
                  <div class="wave-fill" :style="{ width: w.width, background: w.bg }"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="qeeg-specs-mini">
            <div v-for="s in qeegSpecs" :key="s.stat" class="qeeg-spec-tile">
              <div class="stat-badge-xl" style="font-size: 1.32rem;">{{ s.stat }}</div>
              <div style="font-weight: 700; font-size: 0.96rem; margin: 4px 0;">{{ s.title }}</div>
              <div style="font-size: 0.84rem; color: var(--text-secondary); line-height: 1.5;">{{ s.desc }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 6 AI Brain Health Indices -->
      <div style="margin-bottom: 36px;">
        <div style="margin-bottom: 20px;">
          <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--neon-cyan); letter-spacing: 0.14em;">
            QEEG-32FX AI SUMMARY REPORT
          </div>
          <h3 style="font-size: 1.5rem; margin-top: 4px;">뇌파(QEEG)로 분석하는 6대 뇌건강 지수 &amp; 주요 적응증</h3>
        </div>

        <div class="features-6-grid" style="margin-top: 0;">
          <div v-for="idx in qeegHealthIndices" :key="idx.code" class="glass-card feature-card">
            <div style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; color: var(--neon-cyan);">{{ idx.code }} · {{ idx.en }}</div>
            <div style="font-size: 1.16rem; font-weight: 800; color: var(--text-primary);">{{ idx.title }}</div>
            <p style="font-size: 0.94rem; color: var(--text-secondary); line-height: 1.65;">{{ idx.desc }}</p>
            <div class="qeeg-tag-row">
              <span v-for="t in idx.tags" :key="t" class="qeeg-tag">#{{ t }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Health Insurance Reimbursement Table (Desktop) + Stacked Cards (Mobile) -->
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 12px; margin-bottom: 16px;">
          <div>
            <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--neon-cyan); letter-spacing: 0.14em;">
              HEALTH INSURANCE REIMBURSEMENT (2024 기준)
            </div>
            <h3 style="font-size: 1.48rem; margin-top: 4px;">건강보험 요양급여 수가 안내</h3>
          </div>
          <span class="qeeg-warn-pill">※ 광자극(PS)·과호흡(HV) 검사 필수 병행 시 보험 급여 적용</span>
        </div>

        <div class="table-wrap compare-desktop" style="margin-top: 0;">
          <table class="compare-table">
            <thead>
              <tr>
                <th>분류번호 / 코드</th>
                <th>검사 항목</th>
                <th class="col-neon">의원</th>
                <th>병원 이상</th>
                <th class="col-neon">한방병원</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in qeegInsuranceTable" :key="row.code">
                <td><strong>{{ row.category }}</strong> <span style="font-family: var(--font-mono); font-size: 0.86rem; color: var(--text-muted); margin-left: 6px;">{{ row.code }}</span></td>
                <td>{{ row.desc }}</td>
                <td class="col-neon" style="font-family: var(--font-mono);">{{ row.clinic }}</td>
                <td style="font-family: var(--font-mono); color: var(--text-secondary);">{{ row.hospital }}</td>
                <td class="col-neon" style="font-family: var(--font-mono);">{{ row.koreanMed }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mobile Stacked Insurance Cards (Zero Horizontal Scroll) -->
        <div class="compare-mobile-cards" style="margin-top: 0;">
          <div v-for="row in qeegInsuranceTable" :key="row.code" class="glass-card compare-m-card">
            <div class="compare-m-title">
              {{ row.category }} · <span style="font-family: var(--font-mono); color: var(--neon-cyan);">{{ row.code }}</span>
            </div>
            <div style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 12px;">{{ row.desc }}</div>
            <div class="qeeg-m-price-grid">
              <div class="qeeg-m-price-box highlight">
                <span class="qeeg-m-lbl">의원</span>
                <strong class="qeeg-m-val">{{ row.clinic }}</strong>
              </div>
              <div class="qeeg-m-price-box">
                <span class="qeeg-m-lbl">병원 이상</span>
                <strong class="qeeg-m-val">{{ row.hospital }}</strong>
              </div>
              <div class="qeeg-m-price-box highlight">
                <span class="qeeg-m-lbl">한방병원</span>
                <strong class="qeeg-m-val">{{ row.koreanMed }}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { qeegWorkflowTabs, qeegHealthIndices, qeegInsuranceTable, qeegSpecs } from '../data/neonCellData'

const activeStep = ref('awake')
const currentStep = computed(() => qeegWorkflowTabs[activeStep.value])

const brainWaves = [
  { name: 'Delta', role: '깊은 수면 · 회복', hz: '0.5 ~ 4 Hz', width: '42%', color: '#38BDF8', bg: 'linear-gradient(90deg, #0284C7, #38BDF8)' },
  { name: 'Theta', role: '이완 · 기억 · 창의', hz: '4 ~ 8 Hz', width: '58%', color: '#A78BFA', bg: 'linear-gradient(90deg, #6D28D9, #A78BFA)' },
  { name: 'Alpha', role: '안정 각성 · 집중 준비', hz: '8 ~ 12 Hz', width: '84%', color: '#00F0D8', bg: 'linear-gradient(90deg, #00B8A9, #00F0D8)' },
  { name: 'Beta', role: '인지 처리 · 스트레스', hz: '12 ~ 30 Hz', width: '68%', color: '#FF4D8D', bg: 'linear-gradient(90deg, #DB2777, #FF4D8D)' }
]
</script>

<style scoped>
.qeeg-cert-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.cert-chip {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.12);
  color: var(--neon-cyan);
  border: 1px solid rgba(0, 240, 216, 0.34);
}

.cert-chip.violet {
  background: rgba(123, 97, 255, 0.18);
  color: #d4c8ff;
  border-color: rgba(123, 97, 255, 0.42);
}

.qeeg-tab-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.qeeg-detail-box {
  padding: 22px;
  border-radius: 16px;
  background: rgba(6, 11, 20, 0.65);
  border: 1px solid var(--border-subtle);
}

.qeeg-check-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.qeeg-check-list li {
  display: flex;
  gap: 10px;
  font-size: 0.94rem;
  color: var(--text-secondary);
  align-items: flex-start;
}

.wave-bars {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.wave-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wave-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  font-size: 0.94rem;
  color: var(--text-secondary);
}

.wave-hz {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  color: var(--text-primary);
  white-space: nowrap;
}

.wave-track {
  height: 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
}

.wave-fill {
  height: 100%;
  border-radius: 999px;
}

.qeeg-specs-mini {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.qeeg-spec-tile {
  padding: 16px;
  border-radius: 14px;
  background: rgba(6, 11, 20, 0.62);
  border: 1px solid var(--border-subtle);
}

.qeeg-tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}

.qeeg-tag {
  font-size: 0.82rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(123, 97, 255, 0.16);
  color: #d4c8ff;
  border: 1px solid rgba(123, 97, 255, 0.34);
}

.qeeg-warn-pill {
  font-size: 0.86rem;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(255, 77, 141, 0.12);
  color: #ff9ec2;
  border: 1px solid rgba(255, 77, 141, 0.32);
}

.qeeg-m-price-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.qeeg-m-price-box {
  padding: 10px 8px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.qeeg-m-price-box.highlight {
  background: rgba(0, 240, 216, 0.08);
  border-color: rgba(0, 240, 216, 0.34);
}

.qeeg-m-lbl {
  font-size: 0.76rem;
  color: var(--text-muted);
  font-weight: 600;
}

.qeeg-m-val {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  color: var(--text-primary);
}

.qeeg-m-price-box.highlight .qeeg-m-val {
  color: var(--neon-cyan);
}

@media (max-width: 640px) {
  .qeeg-tab-grid,
  .qeeg-specs-mini {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
