<template>
  <div class="home-view">
    <HomeBannerSlider />
    <HeroSection />

    <!-- Concise 3-Pillar Architecture Gateway -->
    <section class="section home-summary-section">
      <div class="container">
        <div class="section-header center">
          <div class="eyebrow">
            <span class="eyebrow-dot"></span>
            SUPER CELL ARCHITECTURE
          </div>
          <h2 class="section-title">
            브랜드·바이오 원료·정밀 디바이스<br />
            <span class="gradient-text">핵심 솔루션 한눈에 보기</span>
          </h2>
          <p class="section-desc">
            각 영역의 세부 페이지에서 임상 데이터, 작동 원리, 도입 프로토콜을 자세히 확인하실 수 있습니다.
          </p>
        </div>

        <div class="three-col-grid home-pillar-grid">
          <div v-for="pillar in pillars" :key="pillar.code" class="glass-card home-pillar-card">
            <div class="pillar-head">
              <span class="pillar-code" :style="{ color: pillar.accent }">{{ pillar.code }}</span>
              <span class="pillar-count">{{ pillar.links.length }} PAGES</span>
            </div>
            <h3 class="pillar-title">{{ pillar.title }}</h3>
            <p class="pillar-desc">{{ pillar.desc }}</p>

            <div class="pillar-links">
              <a
                v-for="link in pillar.links"
                :key="link.route"
                :href="routeHref(link.route)"
                class="pillar-link-row"
                @click.prevent="navigate(link.route)"
              >
                <div>
                  <div class="pillar-link-name">
                    {{ link.label }}
                    <span v-if="link.badge" class="pillar-mini-badge">{{ link.badge }}</span>
                  </div>
                  <div class="pillar-link-sub">{{ link.sub }}</div>
                </div>
                <span class="pillar-arrow">→</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Compact Partners & Medical Solution CTA Strip -->
        <div class="glass-card home-cta-strip">
          <div>
            <div class="eyebrow" style="margin-bottom: 10px;">
              <span class="eyebrow-dot"></span>
              B2B NETWORK &amp; AUTHORIZED ACCESS
            </div>
            <h3 style="font-size: 1.55rem; margin-bottom: 8px;">
              병·의원 &amp; 에스테틱 <span class="gradient-text">턴키 도입 파트너십</span>
            </h3>
            <p style="font-size: 0.98rem; color: var(--text-secondary); max-width: 640px;">
              전국 30+ 파트너 병·의원 네트워크, 표준 영업제안서, 데모 시연 및 교육 아카데미까지
              주식회사 에스티원(ST1)이 원스톱으로 지원합니다.
            </p>
          </div>
          <div class="home-cta-actions">
            <a :href="routeHref('/partners')" class="btn btn-primary" @click.prevent="navigate('/partners')">PARTNERS 도입 문의 →</a>
            <a
              :href="membersUrl"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary"
              title="승인된 멤버 외 접근 제한"
            >
              🔒 메디컬 솔루션 (멤버 전용)
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import HomeBannerSlider from './HomeBannerSlider.vue'
import HeroSection from './HeroSection.vue'
import { routeHref, assetUrl, navigate } from '../utils/router'

const membersUrl = assetUrl('members.html')

const pillars = [
  {
    code: '01 · BRAND',
    title: 'BRAND',
    accent: '#00F0D8',
    desc: '빛과 세포의 정밀 재생 철학을 담은 SUPER CELL 브랜드 아이덴티티와 ST1 조직 체계를 소개합니다.',
    links: [
      { label: 'BI', route: '/brand/bi', sub: '심볼 마크 · 컬러 팔레트 · 타이포그래피 가이드' },
      { label: '조직도', route: '/brand/organization', sub: 'ST1 · SUPER CELL 조직 구성 안내' }
    ]
  },
  {
    code: '02 · MATERIAL',
    title: 'MATERIAL',
    accent: '#7B61FF',
    desc: '상위 1~5% 와튼젤리 엑소좀부터 병원급 스킨 리커버리, 멜라닌·Y존 이너케어 원천 포뮬러.',
    links: [
      { label: '엑소좀 사이언스', route: '/material/exosome', sub: '5.84×10⁸/mL 고순도 · 115.8nm 초균일 NTA 검증' },
      { label: '아티셀 스킨 리커버리', route: '/material/articel', sub: '줄기세포 배양액 100,000ppm 앰플 & 크림 듀오' },
      { label: '더마핑크 멜라닌케어', route: '/material/dermapink', sub: '단 3일 생기 변화 · 3단계 무통 멜라닌 리듬 케어' },
      { label: '위너스템셀 · Y존 이너케어', route: '/material/winer', sub: 'US FDA NDC 원료 · 특허 유산균 pH 4.3' }
    ]
  },
  {
    code: '03 · DEVICE',
    title: 'DEVICE',
    accent: '#FF4D8D',
    desc: '무바늘 정밀 약물 전달부터 뇌파 뉴로피드백, 요양급여 자동평형검사까지 검증된 메디컬 장비.',
    links: [
      { label: '더셀젯', route: '/device/celljet', sub: '무바늘 3mm+ 침투 · 1MHz 고주파 · 630nm LED' },
      { label: '뉴로브레인', route: '/device/neurobrain', sub: '95% 정확도 뇌파분석 · 원격 뉴로피드백 · AI 리포트' },
      { label: '다이나믹 밸런스', route: '/device/dynamic-balance', sub: '요양급여 FX731 자동평형검사 · 5-Mode 균형 분석' }
    ]
  }
]
</script>

<style scoped>
.home-summary-section {
  padding-top: 88px;
}

.home-pillar-card {
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pillar-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.pillar-count {
  color: var(--text-muted);
}

.pillar-title {
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.pillar-desc {
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 6px;
}

.pillar-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: auto;
}

.pillar-link-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 13px 15px;
  border-radius: 14px;
  background: rgba(6, 11, 20, 0.62);
  border: 1px solid var(--border-subtle);
  transition: all 0.22s ease;
}

.pillar-link-row:hover {
  border-color: rgba(0, 240, 216, 0.45);
  background: rgba(0, 240, 216, 0.08);
  transform: translateX(3px);
}

.pillar-link-name {
  font-weight: 700;
  font-size: 0.98rem;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.pillar-link-sub {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-top: 2px;
  line-height: 1.45;
}

.pillar-mini-badge {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.16);
  color: var(--neon-cyan);
  border: 1px solid rgba(0, 240, 216, 0.35);
}

.pillar-arrow {
  font-family: var(--font-mono);
  color: var(--neon-cyan);
  font-weight: 700;
  flex-shrink: 0;
}

.home-cta-strip {
  margin-top: 32px;
  padding: 34px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
  border-color: rgba(0, 240, 216, 0.25);
  background: linear-gradient(135deg, rgba(14, 24, 42, 0.9), rgba(10, 18, 34, 0.85));
}

.home-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 640px) {
  .home-pillar-card,
  .home-cta-strip {
    padding: 22px 16px;
  }
  .home-cta-actions,
  .home-cta-actions .btn {
    width: 100%;
  }
}
</style>
