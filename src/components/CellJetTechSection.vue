<template>
  <section id="tech" class="section">
    <div class="container">
      <div class="section-header">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          NON-INVASIVE DELIVERY · THE CELLJET
        </div>
        <h2 class="section-title">
          통증 없이, 바늘 없이<br />
          진피 <span class="gradient-text">3.0mm</span>까지 정밀 전달
        </h2>
        <p class="section-desc">
          특허 2건 등록 니들프리 인젝터 <strong>더셀젯(THE CELLJET)</strong>.<br />
          특수 공기압 · 1MHz 고주파 · 630nm 레드 LED로 다운타임 없는 즉각 리프팅과 유효성분 전달을 구현합니다.
        </p>
      </div>

      <!-- Interactive Mode Simulator + Penetration Depth -->
      <div class="sim-grid">
        <div class="glass-card sim-console">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 22px; gap: 12px;">
            <div>
              <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--neon-cyan); letter-spacing: 0.14em;">
                INTERACTIVE SIMULATOR
              </div>
              <h3 style="font-size: 1.38rem; margin-top: 4px;">4대 스마트 모드 &amp; 9단계 강도</h3>
            </div>
            <span class="status-live">● READY</span>
          </div>

          <div class="mode-grid">
            <button
              v-for="(m, key) in cellJetModes"
              :key="key"
              type="button"
              class="mode-btn"
              :class="{ active: activeMode === key }"
              @click="activeMode = key"
            >
              <div style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.1em;" :style="{ color: m.accent }">
                {{ m.name }}
              </div>
              <div style="font-weight: 800; font-size: 1.15rem; margin-top: 4px;">{{ m.ko }}</div>
              <div style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 4px;">{{ m.subtitle }}</div>
            </button>
          </div>

          <div class="slider-group">
            <div class="slider-header">
              <span>출력 강도 (INTENSITY)</span>
              <strong style="font-family: var(--font-mono); font-size: 1.08rem; color: var(--neon-cyan);">LEVEL {{ intensity }} / 9</strong>
            </div>
            <input v-model.number="intensity" type="range" min="1" max="9" class="neon-range" />
          </div>

          <div class="slider-group">
            <div class="slider-header">
              <span>연속 분사 속도 (SHOT / SEC)</span>
              <strong style="font-family: var(--font-mono); font-size: 1.08rem; color: var(--neon-cyan);">{{ shotHz }} Hz ({{ shotHz }}연발)</strong>
            </div>
            <input v-model.number="shotHz" type="range" min="1" max="5" class="neon-range" />
          </div>

          <div class="active-level-banner">
            <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--neon-cyan);">
              TARGET ZONE · {{ activeLevelBand.range }}
            </div>
            <div style="font-size: 1.24rem; font-weight: 800; margin-top: 6px;">
              {{ activeLevelBand.area }}
            </div>
            <div style="font-size: 0.96rem; color: var(--text-secondary); margin-top: 4px;">
              {{ activeLevelBand.note }} · 예상 침투 <strong style="color: #fff;">약 {{ estimatedDepth }}mm</strong>
            </div>
          </div>
        </div>

        <!-- Right Column: Device Visual + Depth & Benefits -->
        <div class="glass-card" style="padding: 28px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px;">
          <div class="device-benefit-grid">
            <div style="border-radius: 18px; overflow: hidden; border: 1px solid var(--border-subtle); background: #0b1829;">
              <img :src="cellJetImgUrl" alt="THE CELLJET Needle-Free Injector" style="width: 100%; height: 250px; object-fit: cover; object-position: top;" />
            </div>
            <div>
              <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--neon-cyan); letter-spacing: 0.12em;">
                {{ currentMode.name }} BENEFITS
              </div>
              <h4 style="font-size: 1.32rem; margin: 6px 0 14px;">{{ currentMode.ko }} 기대 효과</h4>
              <ul class="check-list">
                <li v-for="b in currentMode.benefits" :key="b">
                  <span class="check-dot">✓</span>
                  <span>{{ b }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Skin Depth Comparison Visualizer -->
          <div class="depth-box">
            <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--text-secondary); margin-bottom: 14px;">
              PENETRATION DEPTH (표피 → 진피 → SMAS 3.0mm+)
            </div>
            <div class="depth-bars">
              <div class="depth-item">
                <div class="depth-header">
                  <span>Laser (표피층)</span>
                  <strong class="depth-val">0.5mm</strong>
                </div>
                <div class="depth-track"><div class="depth-fill laser" style="width: 24%;"></div></div>
              </div>
              <div class="depth-item">
                <div class="depth-header">
                  <span>RF / 초음파</span>
                  <strong class="depth-val">1.5mm</strong>
                </div>
                <div class="depth-track"><div class="depth-fill rf" style="width: 54%;"></div></div>
              </div>
              <div class="depth-item">
                <div class="depth-header">
                  <span style="color: var(--neon-cyan); font-weight: 800;">THE CELLJET</span>
                  <strong class="depth-val" style="color: var(--neon-cyan);">3.0mm+ SMAS</strong>
                </div>
                <div class="depth-track"><div class="depth-fill celljet" style="width: 96%;"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 6 Visual Spec Cards -->
      <div class="features-6-grid">
        <div v-for="f in cellJetFeatures" :key="f.code" class="glass-card feature-card">
          <div class="stat-badge-xl">{{ f.stat }}</div>
          <div style="font-size: 1.18rem; font-weight: 700; color: var(--text-primary);">{{ f.title }}</div>
          <p style="font-size: 0.96rem; color: var(--text-secondary); line-height: 1.68;">{{ f.desc }}</p>
        </div>
      </div>

      <!-- Comparison Table (Desktop & Tablet) -->
      <div class="table-wrap compare-desktop">
        <table class="compare-table">
          <thead>
            <tr>
              <th>구분</th>
              <th>수술 · 침습 시술</th>
              <th>기존 에어젯 / HIFU</th>
              <th class="col-neon">SUPER CELL × THE CELLJET</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in cellJetComparison" :key="row.metric">
              <td><strong>{{ row.metric }}</strong></td>
              <td style="color: var(--text-muted);">{{ row.surgery }}</td>
              <td style="color: var(--text-secondary);">{{ row.hifu }}</td>
              <td class="col-neon">{{ row.neon }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Comparison Stacked Cards (Mobile, No Horizontal Scroll) -->
      <div class="compare-mobile-cards">
        <div v-for="row in cellJetComparison" :key="row.metric" class="glass-card compare-m-card">
          <div class="compare-m-title">{{ row.metric }}</div>
          <div class="compare-m-neon">
            <span class="compare-m-badge">SUPER CELL × THE CELLJET</span>
            <div class="compare-m-neon-val">{{ row.neon }}</div>
          </div>
          <div class="compare-m-others">
            <div class="compare-m-other-row">
              <span class="compare-m-other-lbl">수술 · 침습</span>
              <span class="compare-m-other-val">{{ row.surgery }}</span>
            </div>
            <div class="compare-m-other-row">
              <span class="compare-m-other-lbl">에어젯 / HIFU</span>
              <span class="compare-m-other-val">{{ row.hifu }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { cellJetModes, cellJetFeatures, cellJetComparison } from '../data/neonCellData'
import { assetUrl } from '../utils/router'

const cellJetImgUrl = assetUrl('images/celljet-device.png')
const activeMode = ref('face')
const intensity = ref(5)
const shotHz = ref(3)

const currentMode = computed(() => cellJetModes[activeMode.value])

const activeLevelBand = computed(() => {
  const levels = currentMode.value.levels
  if (intensity.value <= 3) return levels[0]
  if (intensity.value <= 6) return levels[1]
  return levels[2]
})

const estimatedDepth = computed(() => (0.9 + intensity.value * 0.25).toFixed(1))
</script>

<style scoped>
.status-live {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--neon-cyan);
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.12);
  border: 1px solid rgba(0, 240, 216, 0.38);
}

.active-level-banner {
  padding: 20px 22px;
  border-radius: 16px;
  background: rgba(0, 240, 216, 0.09);
  border: 1px solid rgba(0, 240, 216, 0.34);
}

.check-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.check-list li {
  display: flex;
  gap: 10px;
  font-size: 0.98rem;
  color: var(--text-secondary);
  align-items: flex-start;
}

.check-dot {
  color: var(--neon-cyan);
  font-weight: 800;
}

.depth-box {
  padding: 22px;
  border-radius: 16px;
  background: rgba(6, 11, 20, 0.7);
  border: 1px solid var(--border-subtle);
}

.depth-bars {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.depth-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.depth-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  font-size: 0.94rem;
  color: var(--text-secondary);
}

.depth-val {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  font-weight: 700;
  white-space: nowrap;
  color: var(--text-primary);
}

.depth-track {
  height: 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  overflow: hidden;
}

.depth-fill {
  height: 100%;
  border-radius: 999px;
}

.depth-fill.laser {
  background: rgba(148, 179, 214, 0.32);
  color: #f1f5f9;
}

.depth-fill.rf {
  background: rgba(123, 97, 255, 0.6);
  color: #fff;
}

.depth-fill.celljet {
  background: linear-gradient(90deg, var(--neon-cyan), var(--neon-violet));
  color: #041017;
}
</style>
