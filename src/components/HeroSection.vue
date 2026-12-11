<template>
  <section id="top" class="section brand-overview-section">
    <div class="brand-overview-glow"></div>
    <div class="container">
      <div class="brand-overview-grid">
        <!-- Left: Brand Manifesto & Actions -->
        <div class="brand-overview-copy">
          <div class="eyebrow">
            <span class="eyebrow-dot"></span>
            ST1 REGENERATIVE BIO FLAGSHIP BRAND
          </div>

          <h1 class="brand-overview-title">
            빛과 세포가 여는<br />
            <span class="gradient-text">정밀 재생의 기준</span>, SUPER CELL
          </h1>

          <p class="brand-overview-desc">
            고순도 와튼젤리 엑소좀과 아티셀·더마핑크·위너스템셀 <strong>MATERIAL</strong>,
            무바늘 인젝터 <strong>더셀젯</strong>·<strong>뉴로브레인</strong>·<strong>다이나믹 밸런스</strong> <strong>DEVICE</strong>를
            하나로 통합한 <strong>에스티원(ST1)</strong>의 차세대 재생 바이오 플랫폼입니다.
          </p>

          <div class="brand-overview-actions">
            <a :href="routeHref('/material/exosome')" class="btn btn-primary" @click.prevent="navigate('/material/exosome')">
              솔루션 살펴보기 →
            </a>
            <a :href="routeHref('/brand/bi')" class="btn btn-secondary" @click.prevent="navigate('/brand/bi')">
              SUPER CELL BI 가이드
            </a>
            <a :href="routeHref('/partners')" class="btn btn-secondary" @click.prevent="navigate('/partners')">
              파트너 도입 문의
            </a>
          </div>
        </div>

        <!-- Right: 2x2 Clinical Metrics Bento -->
        <div class="brand-metrics-bento">
          <div v-for="(m, idx) in heroMetrics" :key="m.label" class="glass-card bento-metric-card">
            <div class="bento-metric-top">
              <span class="bento-idx">0{{ idx + 1 }}</span>
              <span class="bento-dot"></span>
            </div>
            <div class="metric-value">
              {{ m.value }}<span class="metric-unit">{{ m.unit }}</span>
            </div>
            <div class="metric-label">{{ m.label }}</div>
            <div class="metric-sub">{{ m.sub }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { heroMetrics } from '../data/neonCellData'
import { routeHref, navigate } from '../utils/router'
</script>

<style scoped>
.brand-overview-section {
  position: relative;
  padding: 76px 0 68px;
  background: radial-gradient(circle at 82% 20%, rgba(0, 240, 216, 0.08), transparent 45%),
    radial-gradient(circle at 12% 85%, rgba(123, 97, 255, 0.09), transparent 48%),
    #060b14;
  overflow: hidden;
}

.brand-overview-glow {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(0, 240, 216, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 240, 216, 0.03) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(circle at 50% 50%, black 25%, transparent 80%);
  pointer-events: none;
}

.brand-overview-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
  gap: 36px;
  align-items: center;
}

.brand-overview-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.025em;
  margin-bottom: 18px;
}

.brand-overview-desc {
  font-size: clamp(0.98rem, 1.3vw, 1.12rem);
  color: var(--text-secondary);
  line-height: 1.78;
  margin-bottom: 28px;
  max-width: 590px;
}

.brand-overview-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.brand-metrics-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.bento-metric-card {
  padding: 24px 22px;
  background: rgba(12, 21, 38, 0.82);
  border-color: rgba(148, 179, 214, 0.18);
}

.bento-metric-card:hover {
  transform: translateY(-3px);
  border-color: rgba(0, 240, 216, 0.42);
}

.bento-metric-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.bento-idx {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.1em;
}

.bento-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--neon-cyan);
  box-shadow: 0 0 10px rgba(0, 240, 216, 0.7);
}

@media (max-width: 1024px) {
  .brand-overview-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
}

@media (max-width: 640px) {
  .brand-overview-section {
    padding: 48px 0 44px;
  }
  .brand-overview-actions .btn {
    width: 100%;
  }
  .brand-metrics-bento {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
}
</style>
