<template>
  <section class="section page-section">
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          DEVICE · NEUROBRAIN EEG &amp; NEUROFEEDBACK
        </div>
        <h1 class="section-title">
          뉴로브레인 <span class="gradient-text">뇌파분석 &amp; 자동화 뉴로피드백</span>
        </h1>
        <p class="section-desc">
          원신호 대비 <strong>95% 정확성</strong>의 무선 뇌파 계측과 <strong>0.5초 초고속 피드백</strong>,
          AWS 클라우드 원격 제어 및 AI 자동 해석 보고서(BFAR·BLEA)를 결합한 차세대 두뇌건강 증진 플랫폼입니다.
        </p>
      </div>

      <!-- 4 Key KPI Metrics -->
      <div class="hero-metrics" style="margin-bottom: 36px;">
        <div v-for="item in neuroBrainStats" :key="item.title" class="metric-card">
          <div class="metric-value">{{ item.stat }}</div>
          <div class="metric-label">{{ item.title }}</div>
          <div class="metric-sub">{{ item.desc }}</div>
        </div>
      </div>

      <!-- 4-Tab Interactive Explorer -->
      <div style="text-align: center;">
        <div class="tab-bar">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="tab-btn"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- TAB 1: Principle & 4 Devices -->
      <div v-if="activeTab === 'devices'">
        <div class="glass-card card-pad" style="margin-bottom: 24px;">
          <div class="nb-tag">NASA BIOFEEDBACK ORIGIN · STRUCTURAL BRAIN PLASTICITY</div>
          <h2 style="font-size: 1.5rem; margin: 8px 0 12px;">
            비약물 뉴로피드백 원리 &amp; MRI 검증 뇌 구조 변화
          </h2>
          <p style="color: var(--text-secondary); font-size: 0.98rem; margin-bottom: 22px;">
            1960년대 미국 NASA 우주비행사 치료에서 발전한 뇌파 바이오피드백으로, 필요한 뇌파는 강화하고 불필요한 뇌파는 억제해
            뇌의 항상성과 자기조절능력을 높입니다. (<em>Ghaziri et al.</em> MRI 검증 연구)
          </p>

          <div class="nb-flow-grid" style="margin-bottom: 22px;">
            <div v-for="(step, idx) in mriSteps" :key="step" class="nb-flow-step">
              <div class="nb-tag">STEP 0{{ idx + 1 }}</div>
              <div style="font-weight: 700; margin-top: 4px; color: var(--text-primary);">{{ step }}</div>
            </div>
          </div>

          <div class="two-col-grid">
            <div class="nb-subbox">
              <div style="font-weight: 800; color: var(--neon-cyan); margin-bottom: 8px;">건강 개선 영역</div>
              <p style="font-size: 0.94rem; color: var(--text-secondary);">
                ADHD, 틱, 자폐 스펙트럼, 간질, 치매 예방, 우울감, 불면증(불면 시 치매 확률 50%↑), 만성 스트레스 완화
              </p>
            </div>
            <div class="nb-subbox">
              <div style="font-weight: 800; color: #c4b5fd; margin-bottom: 8px;">학습 · 퍼포먼스 개선</div>
              <p style="font-size: 0.94rem; color: var(--text-secondary);">
                학습부진 해소, 주의집중력·작업기억력 강화, 정서 안정 및 사회성·성적 향상 (소아·청소년 행동·정서 케어)
              </p>
            </div>
          </div>
        </div>

        <div class="two-col-grid">
          <div v-for="dev in neuroBrainDevices" :key="dev.code" class="glass-card" style="padding: 28px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 10px;">
              <span class="nb-tag">{{ dev.code }}</span>
              <span class="nb-pill">{{ dev.tag }}</span>
            </div>
            <h3 style="font-size: 1.28rem; margin-bottom: 10px;">{{ dev.title }}</h3>
            <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.7;">{{ dev.desc }}</p>
          </div>
        </div>
      </div>

      <!-- TAB 2: Diagnostic Reports & AI -->
      <div v-if="activeTab === 'reports'">
        <div class="two-col-grid" style="margin-bottom: 24px;">
          <div v-for="rep in neuroBrainReports" :key="rep.title" class="glass-card" style="padding: 30px;">
            <span class="nb-pill" style="margin-bottom: 12px; display: inline-block;">{{ rep.badge }}</span>
            <h3 style="font-size: 1.35rem; margin-bottom: 14px;">{{ rep.title }}</h3>
            <ul class="nb-bullet">
              <li v-for="item in rep.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>

        <div class="glass-card card-pad">
          <div class="nb-tag">QUANTITATIVE SCORING &amp; AI NARRATIVE REPORT</div>
          <h3 style="font-size: 1.35rem; margin: 8px 0 14px;">2분 개폐안 검사(BWM) · 5분 정밀검사 즉시 다국어 출력</h3>
          <p style="font-size: 0.96rem; color: var(--text-secondary); margin-bottom: 20px;">
            검사 종료 즉시 한국어·영어·중국어 12P 정밀보고서 또는 2P 요약보고서와 함께
            <strong>AI 자동 해석 서술형 리포트</strong>가 생성되어 상담 및 전후 추적 비교에 바로 활용됩니다.
          </p>

          <div class="two-col-grid">
            <div class="nb-subbox">
              <div style="font-weight: 800; color: var(--neon-cyan); margin-bottom: 10px;">긍정 영향요인 평가 기준 (인지·주의·집중·안정도)</div>
              <div class="score-rows">
                <div class="score-row"><span>86점 이상</span><strong style="color: var(--neon-cyan);">매우 우수</strong></div>
                <div class="score-row"><span>71 ~ 85점</span><strong>우수</strong></div>
                <div class="score-row"><span>56 ~ 70점</span><span style="color: var(--text-secondary);">보통</span></div>
                <div class="score-row"><span>41 ~ 55점</span><span style="color: #fbbf24;">부족</span></div>
                <div class="score-row"><span>40점 이하</span><span style="color: #ff7ba9;">매우 부족</span></div>
              </div>
            </div>
            <div class="nb-subbox">
              <div style="font-weight: 800; color: var(--neon-rose); margin-bottom: 10px;">방해요인 평가 기준 (수면문제·산만도·스트레스)</div>
              <div class="score-rows">
                <div class="score-row"><span>25점 이하</span><strong style="color: var(--neon-cyan);">매우 양호</strong></div>
                <div class="score-row"><span>26 ~ 50점</span><strong>양호 · 관리</strong></div>
                <div class="score-row"><span>51 ~ 75점</span><span style="color: #fbbf24;">주의 · 개선 권장</span></div>
                <div class="score-row"><span>76점 이상</span><strong style="color: #ff7ba9;">반드시 개선 필요</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 3: Cloud & Automated Training -->
      <div v-if="activeTab === 'training'">
        <div class="glass-card card-pad" style="margin-bottom: 24px;">
          <div class="nb-tag">AWS GLOBAL CLOUD · ZERO-ERROR REMOTE TRAINING</div>
          <h2 style="font-size: 1.48rem; margin: 8px 0 12px;">
            관리자·사용자 분리 운영 &amp; 글로벌 클라우드 원격 프로토콜
          </h2>
          <p style="font-size: 0.96rem; color: var(--text-secondary); margin-bottom: 22px;">
            전문가(관리자)가 원격으로 훈련 프로토콜을 셋팅하면 사용자 단말에서 <strong>훈련 오류 Zero</strong>로 자동 실행됩니다.
            AWS 클라우드 서버를 통해 한국·중국·말레이시아·홍콩·태국·페루·우크라이나(전쟁피해자 트라우마 치유 사업)·방글라데시 등
            전 세계 센터 데이터를 국가-지역-센터-사용자 ID 체계로 실시간 통합 관리합니다.
          </p>

          <div class="three-col-grid">
            <div class="nb-subbox">
              <div class="stat-badge-xl">20종</div>
              <div style="font-weight: 800; margin: 6px 0 4px;">Basic Training 애니메이션</div>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">직관적인 시각·청각 피드백 애니메이션과 영화·동영상 시청 연계 훈련 지원</p>
            </div>
            <div class="nb-subbox">
              <div class="stat-badge-xl">10종</div>
              <div style="font-weight: 800; margin: 6px 0 4px;">Sensory-Motor 기능성 게임</div>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">사격·레이저·낚시·활쏘기·모양맞추기 등 SMR 감각운동 리듬 활성화</p>
            </div>
            <div class="nb-subbox">
              <div class="stat-badge-xl">18종</div>
              <div style="font-weight: 800; margin: 6px 0 4px;">표준 훈련 프로토콜</div>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">회당 30분 · 주 3회 · 기본 30회 자동 설계 + 모바일 차세대 <strong>Top Brain Club</strong></p>
            </div>
          </div>
        </div>

        <div class="glass-card" style="padding: 28px;">
          <div class="nb-tag">ALL-IN-ONE CENTER MANAGEMENT</div>
          <h3 style="font-size: 1.25rem; margin: 6px 0 12px;">센터 운영 부가 관리 모듈 통합 지원</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <span v-for="m in ['회원 통합 관리', '일정·출결 관리', '키성장·비만 트래킹', '바른체형 관리', '영양·생활습관 코칭', '전후 변화 비교 차트']" :key="m" class="nb-pill">
              {{ m }}
            </span>
          </div>
        </div>
      </div>

      <!-- TAB 4: Academic, Patents, Academy & Markets -->
      <div v-if="activeTab === 'evidence'">
        <div class="three-col-grid" style="margin-bottom: 24px;">
          <div class="glass-card" style="padding: 28px;">
            <div class="nb-tag">ACADEMIC &amp; GOV PROJECTS</div>
            <h3 style="font-size: 1.24rem; margin: 8px 0 12px;">학술 논문 25+편 &amp; 정부사업</h3>
            <ul class="nb-bullet">
              <li>SCI급 국제학술지(<em>Brain Sciences, 2021</em>) 등 논문 25여 편 검증</li>
              <li>2014~2026 다수 정부지원사업 선정 (의료기기 사용적합성평가·지능형 헬스케어 실증·AI활용 지원사업 등)</li>
              <li>개발: 한국비엔에스교육문화진흥원 · 한국뇌건강연구소 (이협의 원장)</li>
            </ul>
          </div>

          <div class="glass-card" style="padding: 28px;">
            <div class="nb-tag">IP · CERTIFICATIONS</div>
            <h3 style="font-size: 1.24rem; margin: 8px 0 12px;">특허 · 인증 · 상표권 7종</h3>
            <ul class="nb-bullet">
              <li>KC · CE 전자파·안전 인증 획득</li>
              <li>뇌파 제어 완구 특허등록(제10-1857175호) &amp; 뉴로옵티마 단독 훈련 특허출원(제10-2023-0090132호)</li>
              <li>상표권 7종 보유 (뉴로브레인 · 탑브레인클럽 · 뉴로슬리핑 · 1% CLUB 등)</li>
            </ul>
          </div>

          <div class="glass-card" style="padding: 28px;">
            <div class="nb-tag">EXPERT ACADEMY · 14 HOURS</div>
            <h3 style="font-size: 1.24rem; margin: 8px 0 12px;">전문가 교육 &amp; 민간자격 5종</h3>
            <ul class="nb-bullet">
              <li>14시간 체계적 전문가 양성 교육 과정 운영</li>
              <li>민간자격 5종: 뇌교육상담사 · 브레인코칭 지도사 · 브레인 심리 상담사 · 메타인지 태권도 지도자 · 바른체형 지도사</li>
            </ul>
          </div>
        </div>

        <div class="glass-card card-pad">
          <div class="nb-tag">TARGET MARKETS &amp; B2B USE CASES</div>
          <h3 style="font-size: 1.35rem; margin: 8px 0 18px;">핵심 도입 시장 및 활용 시나리오</h3>
          <div class="two-col-grid">
            <div v-for="t in neuroBrainTargets" :key="t.target" class="nb-subbox">
              <div style="font-weight: 800; font-size: 1.08rem; color: var(--neon-cyan); margin-bottom: 6px;">{{ t.target }}</div>
              <div style="font-size: 0.92rem; color: var(--text-primary); margin-bottom: 4px;"><strong>핵심 니즈:</strong> {{ t.need }}</div>
              <div style="font-size: 0.9rem; color: var(--text-secondary);"><strong>활용 방안:</strong> {{ t.usage }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import {
  neuroBrainStats,
  neuroBrainDevices,
  neuroBrainReports,
  neuroBrainTargets
} from '../data/neonCellData'

const activeTab = ref('devices')

const tabs = [
  { id: 'devices', label: '원리 & 디바이스' },
  { id: 'reports', label: 'BFAR·BLEA · AI 리포트' },
  { id: 'training', label: '클라우드 · 자동 훈련' },
  { id: 'evidence', label: '학술 · 자격 · 도입처' }
]

const mriSteps = [
  '뇌세포 증가',
  '뇌세포 크기 증가',
  '신경 교세포 증가',
  '백질·회백질 구조 변화',
  '뇌기능 실질 개선'
]
</script>

<style scoped>
.nb-tag {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--neon-cyan);
}

.nb-pill {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.12);
  color: var(--neon-cyan);
  border: 1px solid rgba(0, 240, 216, 0.32);
}

.two-col-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.nb-flow-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.nb-flow-step {
  padding: 16px 14px;
  border-radius: 14px;
  background: rgba(6, 11, 20, 0.65);
  border: 1px solid var(--border-subtle);
  text-align: center;
}

.nb-subbox {
  padding: 20px;
  border-radius: 16px;
  background: rgba(6, 11, 20, 0.62);
  border: 1px solid var(--border-subtle);
}

.nb-bullet {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nb-bullet li {
  position: relative;
  padding-left: 16px;
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

.nb-bullet li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--neon-cyan);
  font-weight: 800;
}

.score-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.score-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  font-size: 0.92rem;
}

@media (max-width: 1024px) {
  .nb-flow-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .two-col-grid,
  .nb-flow-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
