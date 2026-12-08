<template>
  <section id="top" class="hero">
    <div class="hero-bg">
      <img :src="heroImgUrl" alt="NEON CELL Nano-Exosome Bio-Cell Visualization" />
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
          고순도 와튼젤리 엑소좀과 아티셀·더마핑크·위너스템셀 <strong>MATERIAL</strong>,
          무바늘 인젝터 <strong>더셀젯</strong>·<strong>뉴로브레인</strong>·<strong>다이나믹 밸런스</strong> <strong>DEVICE</strong>를
          하나로 통합한 <strong>에스티원(ST1)</strong>의 차세대 재생 바이오 플랫폼입니다.
        </p>

        <div class="hero-actions">
          <a :href="routeHref('/material/exosome')" class="btn btn-primary" @click.prevent="navigate('/material/exosome')">
            솔루션 살펴보기 →
          </a>
          <a :href="routeHref('/brand/bi')" class="btn btn-secondary" @click.prevent="navigate('/brand/bi')">
            NEON CELL BI 가이드
          </a>
          <a :href="routeHref('/partners')" class="btn btn-secondary" @click.prevent="navigate('/partners')">
            파트너 도입 문의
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
import { routeHref, assetUrl, navigate } from '../utils/router'

const heroImgUrl = assetUrl('images/hero-biocell.jpg')
</script>
