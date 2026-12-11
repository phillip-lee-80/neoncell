<template>
  <section id="bi" class="section">
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          BRAND IDENTITY SYSTEM
        </div>
        <h2 class="section-title">
          <span class="gradient-text">SUPER CELL</span> 브랜드 아이덴티티
        </h2>
        <p class="section-desc">
          <strong>SUPER(초격차 줄기세포·바이오 원천기술) · CELL(고순도 엑소좀 &amp; 정밀 재생)</strong>.<br />
          메디컬의 신뢰감과 미래적 바이오 감도를 하나로 통합한 ST1 공식 브랜드 시스템입니다.
        </p>
      </div>

      <div class="bi-grid">
        <!-- Interactive Logo Preview Stage -->
        <div class="glass-card bi-preview-box">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
            <div>
              <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--neon-cyan); letter-spacing: 0.14em;">
                PRIMARY LOGO LOCKUP
              </div>
              <h3 style="font-size: 1.4rem; margin-top: 4px;">Hex-Nucleus 심볼 &amp; 워드마크</h3>
            </div>
            <div class="bi-theme-tabs">
              <button
                v-for="t in themes"
                :key="t.id"
                class="pill-btn"
                :class="{ active: activeTheme === t.id }"
                type="button"
                @click="activeTheme = t.id"
              >
                {{ t.label }}
              </button>
            </div>
          </div>

          <div class="bi-stage" :class="`theme-${activeTheme}`">
            <NeonCellLogo :variant="activeTheme" :size="72" />
            <div
              style="font-family: var(--font-mono); font-size: 0.82rem; letter-spacing: 0.16em; opacity: 0.78;"
              :style="{ color: activeTheme === 'dark' ? '#B6C7DC' : '#060B14' }"
            >
              LUMINOUS CELLULAR RENEWAL · ST1 INC.
            </div>
          </div>

          <div class="bi-anatomy-grid">
            <div class="bi-anatomy-item">
              <div class="bi-anatomy-num">01</div>
              <div class="bi-anatomy-title">Hexagonal Matrix</div>
              <p class="bi-anatomy-desc">줄기세포 생체 구조</p>
            </div>
            <div class="bi-anatomy-item">
              <div class="bi-anatomy-num">02</div>
              <div class="bi-anatomy-title">Nano-Vesicle Ring</div>
              <p class="bi-anatomy-desc">115.8nm 엑소좀 막</p>
            </div>
            <div class="bi-anatomy-item">
              <div class="bi-anatomy-num">03</div>
              <div class="bi-anatomy-title">Photonics Core</div>
              <p class="bi-anatomy-desc">630nm · 1MHz 발광 핵</p>
            </div>
          </div>
        </div>

        <!-- Typography & Brand Voice -->
        <div class="glass-card bi-preview-box">
          <div>
            <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--neon-cyan); letter-spacing: 0.14em;">
              TYPOGRAPHY &amp; VOICE
            </div>
            <h3 style="font-size: 1.35rem; margin-top: 4px;">서체 시스템 &amp; 브랜드 슬로건</h3>
          </div>

          <div class="type-specimen">
            <div class="type-row">
              <div class="type-meta">DISPLAY / WORDMARK</div>
              <div style="font-family: var(--font-display); font-weight: 800; font-size: clamp(1.35rem, 3vw, 1.95rem); letter-spacing: 0.06em;">
                Outfit · SUPER CELL
              </div>
            </div>

            <div class="type-row">
              <div class="type-meta">KOREAN EDITORIAL</div>
              <div style="font-family: var(--font-body); font-weight: 700; font-size: clamp(1.1rem, 2.2vw, 1.38rem);">
                Pretendard · 통증 없이 세포를 깨우다
              </div>
            </div>

            <div class="type-row">
              <div class="type-meta">CLINICAL TELEMETRY</div>
              <div style="font-family: var(--font-mono); font-weight: 700; font-size: clamp(0.92rem, 1.8vw, 1.2rem); color: var(--neon-cyan); word-break: break-all;">
                5.84e+08 · 115.8nm · 630nm · pH 4.3
              </div>
            </div>
          </div>

          <div class="bi-tagline-bar">
            <span style="color: var(--neon-cyan); font-weight: 700;">SLOGAN</span>
            <span style="font-weight: 600;">"빛과 세포의 정밀 융합 — Luminous Cellular Renewal"</span>
          </div>
        </div>
      </div>

      <!-- Clickable Color Palette -->
      <div class="bi-swatches">
        <button
          v-for="c in brandColors"
          :key="c.hex"
          type="button"
          class="swatch-card"
          @click="copyColor(c)"
        >
          <div class="swatch-color" :style="{ backgroundColor: c.hex }"></div>
          <div class="swatch-hex">{{ c.hex }}</div>
          <div class="swatch-name">{{ c.name }}</div>
          <div class="swatch-role">{{ c.role }}</div>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import NeonCellLogo from './NeonCellLogo.vue'
import { brandColors } from '../data/neonCellData'

const emit = defineEmits(['notify'])
const activeTheme = ref('dark')

const themes = [
  { id: 'dark', label: 'Obsidian Dark' },
  { id: 'light', label: 'Clinical Light' },
  { id: 'accent', label: 'Bio-Cyan' }
]

const copyColor = (color) => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(color.hex).catch(() => {})
  }
  emit('notify', `${color.name} (${color.hex}) 컬러 코드가 복사되었습니다.`)
}
</script>

<style scoped>
.bi-anatomy-item {
  padding: 18px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
}

.bi-anatomy-num {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--neon-cyan);
  margin-bottom: 6px;
}

.bi-anatomy-title {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.bi-anatomy-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.type-specimen {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.type-row {
  padding: 20px 22px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
}

.type-meta {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.bi-tagline-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 18px 22px;
  border-radius: 14px;
  background: rgba(0, 240, 216, 0.08);
  border: 1px solid rgba(0, 240, 216, 0.28);
  font-size: 0.98rem;
}
</style>
