<template>
  <section id="solutions" class="section">
    <div class="container">
      <div class="section-header center">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          SPECIALIZED CARE PORTFOLIO
        </div>
        <h2 class="section-title">
          피부·멜라닌·Y존·병의원 확장까지<br />
          <span class="gradient-text">NEON CELL 토탈 라인업</span>
        </h2>
        <p class="section-desc">
          클리닉과 에스테틱 현장에서 즉시 수익화할 수 있는 검증된 특화 솔루션 포트폴리오입니다.
        </p>
      </div>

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

      <!-- TAB 0: ARTICEL Skin Recovery -->
      <div v-if="activeTab === 'articel'">
        <div class="lineup-split" style="margin-bottom: 24px;">
          <div class="glass-card" style="overflow: hidden;">
            <img
              src="/images/articel-duo.png"
              alt="ARTICEL Recovery Ampoule & Recovery Cream Duo"
              style="width: 100%; height: 390px; object-fit: cover; object-position: center 42%;"
            />
            <div style="padding: 32px;">
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap;">
                <span class="cert-pill">의학 · 생물학 · 공학 협업</span>
                <span class="cert-pill">미백 · 주름 · 보습 3중 기능성</span>
                <span class="cert-pill">에어리스 산화차단</span>
              </div>
              <h3 style="font-size: 1.72rem; margin-bottom: 10px;">
                아티셀 <span class="gradient-text">Awaken the Memory of Light</span>
              </h3>
              <p style="font-size: 1.02rem; color: var(--text-secondary); line-height: 1.75;">
                ST1 줄기세포 연구소에서 의학박사·생물학 전문가·기계공학박사가 직접 개발한
                <strong>병원급 줄기세포 스킨 리커버리 듀오</strong>.
                병·의원 시술용 줄기세포 배양액을 그대로 담아 세포 본연의 빛과 자생력을 되살립니다.
              </p>
              <div class="area-tags">
                <span v-for="t in ['Gentle Touch', 'Balanced Care', 'Stem Cell Science', '시술 후 회복', '노화·민감성 피부']" :key="t" class="cert-pill" style="font-size: 0.82rem;">
                  #{{ t }}
                </span>
              </div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div v-for="prod in articelProducts" :key="prod.name" class="glass-card" style="padding: 30px;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
                <div>
                  <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--neon-cyan);">
                    {{ prod.step }} · {{ prod.volume }}
                  </div>
                  <h4 style="font-size: 1.38rem; margin-top: 4px;">{{ prod.ko }}</h4>
                  <div style="font-family: var(--font-display); font-size: 0.92rem; color: var(--text-muted);">{{ prod.name }}</div>
                </div>
                <div style="text-align: right;">
                  <div class="stat-badge-xl">{{ prod.ppm }}</div>
                  <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">줄기세포 배양액</div>
                </div>
              </div>

              <ul class="bullet-list" style="margin-bottom: 16px;">
                <li v-for="h in prod.highlights" :key="h">{{ h }}</li>
              </ul>

              <div class="articel-tip-bar">
                <span style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 800; color: var(--neon-cyan);">{{ prod.tipLabel }}</span>
                <span style="font-size: 0.92rem; color: var(--text-primary);">{{ prod.tip }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="three-col-grid">
          <div v-for="p in articelPillars" :key="p.num" class="glass-card" style="padding: 28px;">
            <div class="stat-badge-xl" style="margin-bottom: 10px;">{{ p.num }}</div>
            <div style="font-size: 1.18rem; font-weight: 800; margin-bottom: 8px;">{{ p.title }}</div>
            <p style="font-size: 0.96rem; color: var(--text-secondary); line-height: 1.68;">{{ p.desc }}</p>
          </div>
        </div>
      </div>

      <!-- TAB 1: DermaPink -->
      <div v-if="activeTab === 'dermapink'">
        <div class="lineup-split">
          <div class="glass-card" style="overflow: hidden;">
            <img src="/images/dermapink-kit.jpg" alt="DermaPink Ampoule & Cream Kit" style="width: 100%; height: 360px; object-fit: cover;" />
            <div style="padding: 32px;">
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                <span class="rose-badge">단 3일 생기 변화</span>
                <span class="rose-badge">무통 · 저자극</span>
              </div>
              <h3 style="font-size: 1.65rem; margin-bottom: 12px;">
                더마핑크 <span class="gradient-rose">핑크빛 3단계 멜라닌 케어</span>
              </h3>
              <p style="font-size: 1.02rem; color: var(--text-secondary); line-height: 1.75;">
                억지 미백이 아닌 멜라닌 흐름을 부드럽게 정돈하는 임상 프로토콜.
                전문가용 앰플(2ml×10)과 홈케어 크림(10g)으로 자연스러운 핑크빛 혈색을 완성합니다.
              </p>
              <div class="area-tags">
                <span v-for="a in ['유륜', '입술', '팔꿈치', '무릎', '겨드랑이', 'Y존·외음부', '엉덩이밑', '뒷목']" :key="a" class="area-tag">
                  #{{ a }}
                </span>
              </div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div class="glass-card" style="padding: 30px;">
              <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--neon-rose); margin-bottom: 16px;">
                3-STEP MELANIN REGULATION
              </div>
              <div style="display: flex; flex-direction: column; gap: 16px;">
                <div v-for="s in dermaPinkSteps" :key="s.step" class="step-row">
                  <div class="step-pill">{{ s.step }}</div>
                  <div>
                    <div style="font-weight: 800; font-size: 1.12rem;">
                      {{ s.ko }}
                      <span style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--text-muted); margin-left: 6px;">{{ s.en }}</span>
                    </div>
                    <p style="font-size: 0.96rem; color: var(--text-secondary); margin-top: 5px;">{{ s.desc }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px;">
              <div v-for="p in dermaPinkProducts" :key="p.name" class="glass-card" style="padding: 24px;">
                <div style="font-family: var(--font-display); font-weight: 800; font-size: 1.2rem; color: var(--neon-cyan);">
                  {{ p.name }}
                </div>
                <div style="font-size: 0.9rem; color: var(--text-muted); margin: 4px 0 14px;">{{ p.spec }}</div>
                <div v-for="g in p.groups" :key="g.cat" style="margin-bottom: 12px;">
                  <div style="font-size: 0.92rem; font-weight: 700; color: var(--text-primary);">{{ g.cat }}</div>
                  <div style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;">{{ g.ing }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 2: Winer Stem Cell & Lacto W -->
      <div v-if="activeTab === 'winer'">
        <div class="glass-card" style="padding: 38px; margin-bottom: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 18px; margin-bottom: 30px;">
            <div>
              <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--neon-rose); letter-spacing: 0.14em;">
                Y-ZONE &amp; INNER CELLULAR ANTI-AGING
              </div>
              <h3 style="font-size: 1.75rem; margin-top: 6px;">
                위너스템셀(Winer Stem Cell) &amp; 락토W뷰티케어
              </h3>
              <p style="font-size: 1.04rem; color: var(--text-secondary); margin-top: 8px; max-width: 740px;">
                여성 시크릿 존 항염·탄력 회복부터 남성 골반저·전립선 활력까지 —
                <strong>미국 FDA NDC 승인 원료</strong>와 <strong>KCL 품질검사</strong>로 안전성을 입증했습니다.
              </p>
            </div>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <span class="cert-pill">US FDA NDC 승인</span>
              <span class="cert-pill">KCL 시험성적서</span>
              <span class="cert-pill">약산성 pH 4.3</span>
            </div>
          </div>

          <div class="three-col-grid">
            <div v-for="ing in winerCoreIngredients" :key="ing.title" class="inner-card">
              <div style="font-family: var(--font-mono); font-size: 0.84rem; font-weight: 700; color: var(--neon-cyan); margin-bottom: 10px;">
                {{ ing.badge }}
              </div>
              <div style="font-weight: 800; font-size: 1.2rem; margin-bottom: 10px;">{{ ing.title }}</div>
              <p style="font-size: 0.96rem; color: var(--text-secondary); line-height: 1.7;">{{ ing.desc }}</p>
            </div>
          </div>

          <!-- Visual pH 4.3 Ecosystem Scale -->
          <div style="margin-top: 26px; padding: 22px 24px; border-radius: 16px; background: rgba(6, 11, 20, 0.65); border: 1px solid var(--border-subtle);">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <strong style="font-size: 1.05rem;">특허 질 유산균 4종이 지키는 건강한 약산성 생태계</strong>
              <span style="font-family: var(--font-mono); color: var(--neon-cyan); font-weight: 700;">OPTIMAL pH 4.3</span>
            </div>
            <div class="ph-scale-bar">
              <div class="ph-step">pH 2.0<br />강산성</div>
              <div class="ph-step active">pH 4.3<br />★ 최적 약산성</div>
              <div class="ph-step">pH 5.5<br />약산성</div>
              <div class="ph-step">pH 7.0<br />중성</div>
              <div class="ph-step">pH 8.5<br />약알칼리</div>
              <div class="ph-step">pH 10<br />알칼리</div>
              <div class="ph-step">pH 12<br />강알칼리</div>
            </div>
          </div>
        </div>

        <div class="two-col-benefits">
          <div class="glass-card" style="padding: 32px;">
            <div style="font-weight: 800; font-size: 1.24rem; color: var(--neon-rose); margin-bottom: 16px;">
              ♀ 여성 시크릿 존 · 항노화 솔루션
            </div>
            <ul class="bullet-list">
              <li>직접 분사형 특허 질 유산균(락토W)으로 압도적 도달 효율</li>
              <li>질 세포 면역 강화, 항염·항균 케어 및 콜라겐 조직 복원</li>
              <li>골반저근 탄력 정상화 및 생식 노화 근본 예방</li>
              <li>자극·알레르기·내성 걱정 없는 일상 케어 가능</li>
            </ul>
          </div>
          <div class="glass-card" style="padding: 32px;">
            <div style="font-weight: 800; font-size: 1.24rem; color: var(--neon-cyan); margin-bottom: 16px;">
              ♂ 남성 골반저 · 전립선 활력 솔루션
            </div>
            <ul class="bullet-list">
              <li>꼬리뼈~치골 골반저근 강화 및 코어 체형 정상화</li>
              <li>자율신경 연계 전립선·비뇨생식기 활력 증진</li>
              <li>척추·요통·둔부 근육 활성화 및 다운에이징 시너지</li>
              <li>더셀젯 스페셜 모드 결합 시 비침습 심부 케어 극대화</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- TAB 3: ST1 Medical & Aesthetic Expansion -->
      <div v-if="activeTab === 'expansion'">
        <div class="three-col-grid">
          <div v-for="prog in expansionPrograms" :key="prog.category" class="glass-card" style="padding: 32px;">
            <div style="font-size: 2rem; color: var(--neon-cyan); margin-bottom: 14px;">{{ prog.icon }}</div>
            <h3 style="font-size: 1.32rem; margin-bottom: 18px;">{{ prog.category }}</h3>
            <ul class="bullet-list">
              <li v-for="item in prog.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import {
  articelProducts,
  articelPillars,
  dermaPinkSteps,
  dermaPinkProducts,
  winerCoreIngredients,
  expansionPrograms
} from '../data/neonCellData'

const activeTab = ref('articel')

const tabs = [
  { id: 'articel', label: '아티셀 스킨 리커버리' },
  { id: 'dermapink', label: '더마핑크 멜라닌케어' },
  { id: 'winer', label: '위너스템셀 · Y존 이너케어' },
  { id: 'expansion', label: '병·의원 & 에스테틱 확장' }
]
</script>

<style scoped>
.articel-tip-bar {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(0, 240, 216, 0.07);
  border: 1px solid rgba(0, 240, 216, 0.25);
}

.rose-badge {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 77, 141, 0.16);
  color: #ff8fb8;
  border: 1px solid rgba(255, 77, 141, 0.36);
}

.area-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.area-tag {
  font-size: 0.9rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 77, 141, 0.12);
  color: #ff9ec2;
  border: 1px solid rgba(255, 77, 141, 0.28);
}

.step-row {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  padding: 18px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
}

.step-pill {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--neon-rose);
  background: rgba(255, 77, 141, 0.16);
  padding: 6px 12px;
  border-radius: 10px;
  white-space: nowrap;
}

.cert-pill {
  font-family: var(--font-mono);
  font-size: 0.84rem;
  font-weight: 700;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.12);
  color: var(--neon-cyan);
  border: 1px solid rgba(0, 240, 216, 0.34);
}

.inner-card {
  padding: 26px;
  border-radius: 18px;
  background: rgba(6, 11, 20, 0.62);
  border: 1px solid var(--border-subtle);
}

.two-col-benefits {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.bullet-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bullet-list li {
  position: relative;
  padding-left: 18px;
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

.bullet-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--neon-cyan);
  font-weight: 800;
}

@media (max-width: 768px) {
  .two-col-benefits {
    grid-template-columns: 1fr;
  }
}
</style>
