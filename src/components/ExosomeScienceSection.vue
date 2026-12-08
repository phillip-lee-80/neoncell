<template>
  <section id="science" class="section">
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          CORE BIO SCIENCE · HIGH-PURITY EXOSOME
        </div>
        <h2 class="section-title">
          선별된 엘리트 줄기세포 <span class="gradient-text">1~5%</span>,<br />
          데이터로 증명하는 고순도 엑소좀
        </h2>
        <p class="section-desc">
          글루타치온 모니터링 기반 품질 선별 플랫폼(PCT 특허 25건)으로 정제한
          50~200nm 초균일 나노 엑소좀이 피부와 두피 깊숙이 도달합니다.
        </p>
      </div>

      <div class="science-grid">
        <div class="science-visual">
          <img :src="exosomeImgUrl" alt="Wharton's Jelly High-Purity Nano Exosome" />
          <div class="science-visual-caption">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap;">
              <span class="badge-chip">PCT 특허 25건</span>
              <span class="badge-chip violet">식약처 생산 기준 준수</span>
            </div>
            <div style="font-weight: 800; font-size: 1.22rem;">
              탯줄 와튼젤리 유래 엘리트 엑소좀
            </div>
            <div style="font-size: 0.96rem; color: var(--text-secondary); margin-top: 6px;">
              평균 115.8nm · 표준편차 34.0nm의 압도적 입자 균일도
            </div>
          </div>
        </div>

        <!-- Interactive NTA Particle Benchmark -->
        <div class="glass-card chart-panel">
          <div>
            <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--neon-cyan); letter-spacing: 0.14em;">
              NTA CLINICAL BENCHMARK DATA
            </div>
            <h3 style="font-size: 1.45rem; margin-top: 6px; margin-bottom: 20px;">
              타사 엑소좀 대비 정밀 입자 분석
            </h3>

            <div class="bi-theme-tabs" style="margin-bottom: 28px;">
              <button
                v-for="(metric, key) in exosomeBenchmarks"
                :key="key"
                type="button"
                class="pill-btn"
                :class="{ active: activeMetric === key }"
                @click="activeMetric = key"
              >
                {{ metric.label }}
              </button>
            </div>

            <div v-for="item in currentBenchmark.items" :key="item.name" class="bar-row">
              <div class="bar-label-row">
                <span :style="{ fontWeight: item.highlight ? 800 : 600, color: item.highlight ? '#00F0D8' : '#B6C7DC' }">
                  {{ item.name }}
                </span>
                <span style="font-family: var(--font-mono); font-weight: 800; font-size: 1.12rem;" :style="{ color: item.highlight ? '#00F0D8' : '#B6C7DC' }">
                  {{ item.display }}
                </span>
              </div>
              <div class="bar-track">
                <div
                  class="bar-fill"
                  :class="item.highlight ? 'highlight' : 'muted'"
                  :style="{ width: `${Math.min(100, Math.round((item.value / item.max) * 100))}%` }"
                ></div>
              </div>
            </div>
          </div>

          <div class="insight-box">
            <div style="font-family: var(--font-mono); font-size: 0.84rem; font-weight: 700; color: var(--neon-cyan); margin-bottom: 6px;">
              {{ currentBenchmark.higherIsBetter ? '▲ 높을수록 고농도' : '▼ 낮을수록 초미세 · 고균일' }}
            </div>
            <p style="font-size: 1rem; color: var(--text-primary); line-height: 1.65;">
              {{ currentBenchmark.insight }}
            </p>
          </div>
        </div>
      </div>

      <!-- 3 Big Proof Cards -->
      <div class="qa-grid">
        <div v-for="item in exosomeQuestions" :key="item.q" class="glass-card qa-card">
          <div class="stat-badge-xl" style="margin-bottom: 12px;">{{ item.badge }}</div>
          <div style="font-weight: 700; color: var(--text-primary); font-size: 1.18rem; margin-bottom: 10px;">
            {{ item.q }}
          </div>
          <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.72;">
            {{ item.a }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { exosomeBenchmarks, exosomeQuestions } from '../data/neonCellData'
import { assetUrl } from '../utils/router'

const exosomeImgUrl = assetUrl('images/exosome-science.jpg')
const activeMetric = ref('concentration')
const currentBenchmark = computed(() => exosomeBenchmarks[activeMetric.value])
</script>

<style scoped>
.badge-chip {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.16);
  color: var(--neon-cyan);
  border: 1px solid rgba(0, 240, 216, 0.4);
}

.badge-chip.violet {
  background: rgba(123, 97, 255, 0.22);
  color: #d4c8ff;
  border-color: rgba(123, 97, 255, 0.44);
}

.insight-box {
  padding: 20px 22px;
  border-radius: 16px;
  background: rgba(0, 240, 216, 0.07);
  border: 1px solid rgba(0, 240, 216, 0.26);
}
</style>
