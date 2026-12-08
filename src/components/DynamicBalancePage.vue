<template>
  <section class="section page-section">
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          DEVICE · COMPUTERIZED STABILOMETRY (FX731)
        </div>
        <h1 class="section-title">
          다이나믹 밸런스 <span class="gradient-text">자동평형검사 &amp; 동적 균형 분석</span>
        </h1>
        <p class="section-desc">
          m-CTSIB 검사를 자동화해 전정기능을 객관적으로 평가하고, 정적 1종·동적 4종의 5가지 측정 모드로
          체중심(COP) 변화를 정밀 분석하는 <strong>요양급여 대상 확인 의료기기(코드 FX731)</strong>입니다.
        </p>
      </div>

      <!-- Certification Badges -->
      <div class="db-badge-row">
        <span class="db-chip">요양급여 코드 FX731 (접수번호 W2601193)</span>
        <span class="db-chip">의료기기 제조신고 1등급 (제신 25-260호)</span>
        <span class="db-chip violet">GS인증 1등급 · KC인증 · 국내특허</span>
        <span class="db-chip rose">이석증 · 전정신경염 · 메니에르병 · 어지럼증</span>
      </div>

      <!-- 4 Key KPI Cards -->
      <div class="hero-metrics" style="margin-bottom: 32px;">
        <div class="metric-card">
          <div class="metric-value">5<span class="metric-unit">Mode</span></div>
          <div class="metric-label">정적 1종 · 동적 4종</div>
          <div class="metric-sub">양발·한발 지지 균형 비교</div>
        </div>
        <div class="metric-card">
          <div class="metric-value">FX731</div>
          <div class="metric-label">행위요양급여 확인</div>
          <div class="metric-sub">2026.8.12 심평원 대상 확인</div>
        </div>
        <div class="metric-card">
          <div class="metric-value">4.4<span class="metric-unit">kg</span></div>
          <div class="metric-label">DB-5M-24001 초경량</div>
          <div class="metric-sub">557×436×33mm · 충전식 배터리</div>
        </div>
        <div class="metric-card">
          <div class="metric-value">PDF</div>
          <div class="metric-label">상세 리포트 &amp; 게임</div>
          <div class="metric-sub">화면 조회 · PDF 저장 · 출력 · 타겟게임</div>
        </div>
      </div>

      <!-- 5 Modes & m-CTSIB Protocol -->
      <div class="db-two-col" style="margin-bottom: 24px;">
        <div class="glass-card card-pad">
          <div class="db-tag">5 MEASUREMENT MODES</div>
          <h2 style="font-size: 1.4rem; margin: 8px 0 18px;">기능적 동작 5가지 측정 모드</h2>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div v-for="m in dynamicBalanceModes" :key="m.mode" class="db-list-card">
              <span class="db-mode-badge">{{ m.mode }}</span>
              <div>
                <div style="font-weight: 800; font-size: 1.04rem;">{{ m.title }}</div>
                <p style="font-size: 0.92rem; color: var(--text-secondary); margin-top: 3px;">{{ m.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="glass-card card-pad">
          <div class="db-tag">m-CTSIB PROTOCOL · FX731</div>
          <h2 style="font-size: 1.4rem; margin: 8px 0 18px;">자동평형검사 5단계 프로토콜</h2>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div v-for="p in dynamicBalanceProtocols" :key="p.step" class="db-list-card">
              <span class="db-mode-badge violet">STEP {{ p.step }}</span>
              <div>
                <div style="font-weight: 800; font-size: 1.04rem;">
                  {{ p.name }}
                  <span style="font-size: 0.84rem; color: var(--neon-cyan); font-weight: 600; margin-left: 6px;">{{ p.target }}</span>
                </div>
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 3px;">감각 평가: {{ p.senses }}</p>
              </div>
            </div>
          </div>

          <div class="db-insurance-box">
            <div class="db-tag">요양급여 대상 확인 (2026.8.12)</div>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 6px; line-height: 1.65;">
              건강보험심사평가원 「국민건강보험 요양급여의 기준에 관한 규칙」 제9조의2에 따라
              다이나믹 밸런스(운동실조 모화기, 제8802호)를 <strong>행위 요양급여대상(너-731 자동평형검사 유사)</strong>으로 확인하였습니다.
              (이비인후과 · 신경과 · 재활의학과 등)
            </p>
          </div>
        </div>
      </div>

      <!-- Product Specs & Clinical Evidence -->
      <div class="three-col-grid">
        <div class="glass-card" style="padding: 28px;">
          <div class="db-tag">HARDWARE SPECS</div>
          <h3 style="font-size: 1.22rem; margin: 8px 0 14px;">제품 사양 (DB-5M-24001)</h3>
          <div class="db-spec-rows">
            <div class="db-spec-row"><span>품목명</span><strong>운동실조 모화기</strong></div>
            <div class="db-spec-row"><span>측정 방식</span><strong>밸런스 인덱스 기반</strong></div>
            <div class="db-spec-row"><span>본체 크기</span><strong>557 × 436 × 33 mm</strong></div>
            <div class="db-spec-row"><span>본체 무게</span><strong>약 4.4 kg</strong></div>
            <div class="db-spec-row"><span>전원</span><strong>DC 5V 1A / 충전식</strong></div>
            <div class="db-spec-row"><span>결과 제공</span><strong>화면 · PDF · 출력</strong></div>
          </div>
        </div>

        <div class="glass-card" style="padding: 28px;">
          <div class="db-tag">REPORT &amp; VALIDATION</div>
          <h3 style="font-size: 1.22rem; margin: 8px 0 14px;">4대 분석 지표 &amp; 임상 논문</h3>
          <ul class="db-bullet">
            <li><strong>4대 리포트 지표</strong>: 좌우·앞뒤 체중 분포, 균형 등급화(Z-score 기준), 체형 타입 분류, COP 이동 경로 패턴</li>
            <li><em>Int J Environ Res Public Health (2025)</em>: 유방절제술 환자 균형능력 임상연구논문</li>
            <li><em>Int J Sports Exercise (2023)</em>: 정적·동적 자세 기반 균형 데이터 비교 검증</li>
            <li>일상환경 기반 균형 측정 장비 실사용 검증 완료</li>
          </ul>
        </div>

        <div class="glass-card" style="padding: 28px;">
          <div class="db-tag">DEPLOYMENT SITES</div>
          <h3 style="font-size: 1.22rem; margin: 8px 0 14px;">다양한 활용 현장</h3>
          <ul class="db-bullet">
            <li><strong>의료기관 실증 및 균형 평가</strong>: 병원 · 한방병원 · 한의원 · 보건기관 전정·낙상 위험도 검사</li>
            <li><strong>학교 · 공공기관 건강 체험존</strong>: 학생, 교직원, 지역주민 체형·균형 건강 프로그램</li>
            <li><strong>전시 · 기업 헬스케어</strong>: 학회 시연, 기업 임직원 근골격·밸런스 관리 프로그램</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { dynamicBalanceModes, dynamicBalanceProtocols } from '../data/neonCellData'
</script>

<style scoped>
.db-badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
}

.db-chip {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.12);
  color: var(--neon-cyan);
  border: 1px solid rgba(0, 240, 216, 0.34);
}

.db-chip.violet {
  background: rgba(123, 97, 255, 0.16);
  color: #d4c8ff;
  border-color: rgba(123, 97, 255, 0.38);
}

.db-chip.rose {
  background: rgba(255, 77, 141, 0.14);
  color: #ff9ec2;
  border-color: rgba(255, 77, 141, 0.35);
}

.db-tag {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--neon-cyan);
}

.db-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.db-list-card {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 15px 16px;
  border-radius: 14px;
  background: rgba(6, 11, 20, 0.62);
  border: 1px solid var(--border-subtle);
}

.db-mode-badge {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 800;
  padding: 5px 10px;
  border-radius: 9px;
  background: rgba(0, 240, 216, 0.14);
  color: var(--neon-cyan);
  white-space: nowrap;
  flex-shrink: 0;
}

.db-mode-badge.violet {
  background: rgba(123, 97, 255, 0.18);
  color: #d4c8ff;
}

.db-insurance-box {
  margin-top: 18px;
  padding: 18px;
  border-radius: 14px;
  background: rgba(0, 240, 216, 0.07);
  border: 1px solid rgba(0, 240, 216, 0.28);
}

.db-spec-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.db-spec-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.93rem;
}

.db-spec-row span {
  color: var(--text-muted);
}

.db-bullet {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.db-bullet li {
  position: relative;
  padding-left: 16px;
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

.db-bullet li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--neon-cyan);
  font-weight: 800;
}

@media (max-width: 960px) {
  .db-two-col {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
