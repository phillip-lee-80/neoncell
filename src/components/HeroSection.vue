<template>
  <section id="top" class="hero">
    <div class="hero-bg">
      <img src="/images/hero-biocell.jpg" alt="NEON CELL Nano-Exosome Bio-Cell Visualization" />
      <div class="hero-overlay"></div>
      <div class="hero-grid-bg"></div>
    </div>

    <div class="container">
      <div class="hero-content">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          ST1 REGENERATIVE BIO FLAGSHIP BRAND
        </div>

        <h1 class="hero-title">
          빛과 세포가 여는<br />
          <span class="gradient-text">정밀 재생의 기준</span>,<br />
          NEON CELL
        </h1>

        <p class="hero-subtitle">
          고순도 와튼젤리 엑소좀과 무바늘 인젝터 <strong>더셀젯</strong>,
          더마핑크·Y존 이너케어, 병·의원 정밀진단까지 하나로 통합한
          <strong>에스티원(ST1)</strong>의 차세대 재생 바이오 플랫폼입니다.
        </p>

        <div class="hero-actions">
          <a href="#solutions" class="btn btn-primary">
            토탈 솔루션 살펴보기 →
          </a>
          <a href="#bi" class="btn btn-secondary">
            NEON CELL BI 가이드
          </a>
        </div>
      </div>

      <div class="hero-metrics">
        <div v-for="m in heroMetrics" :key="m.label" class="metric-card">
          <div class="metric-value">
            {{ m.value }}<span class="metric-unit">{{ m.unit }}</span>
          </div>
          <div class="metric-label">{{ m.label }}</div>
          <div class="metric-sub">{{ m.sub }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { heroMetrics } from '../data/neonCellData'
</script>
