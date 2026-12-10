<template>
  <section class="banner-slider-section" aria-label="ST1 핵심 역량 배너 슬라이드">
    <div class="container">
      <div
        class="banner-slider"
        @mouseenter="stopTimer"
        @mouseleave="startTimer"
      >
      <div
        v-for="(slide, idx) in slides"
        :key="slide.id"
        class="banner-slide"
        :class="{ active: current === idx }"
      >
        <img :src="slide.image" :alt="slide.title" class="banner-bg-img" />
        <div class="banner-mobile-scrim"></div>

        <div class="container banner-overlay-inner">
          <div class="banner-copy">
            <div class="banner-eyebrow">
              <span class="eyebrow-dot"></span>
              {{ slide.eyebrow }}
            </div>
            <h2 class="banner-title">{{ slide.title }}</h2>
            <p class="banner-desc">{{ slide.desc }}</p>
            <div class="banner-tags">
              <span v-for="tag in slide.tags" :key="tag" class="banner-tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Prev / Next Arrows -->
      <button type="button" class="banner-arrow prev" aria-label="이전 슬라이드" @click="prevSlide">‹</button>
      <button type="button" class="banner-arrow next" aria-label="다음 슬라이드" @click="nextSlide">›</button>

      <!-- Bottom Indicators & Counter -->
      <div class="banner-controls">
        <div class="banner-dots">
          <button
            v-for="(slide, idx) in slides"
            :key="slide.id"
            type="button"
            class="banner-dot"
            :class="{ active: current === idx }"
            :aria-label="`${idx + 1}번 슬라이드: ${slide.title}`"
            @click="goTo(idx)"
          ></button>
        </div>
        <span class="banner-counter">0{{ current + 1 }} / 0{{ slides.length }}</span>
      </div>
    </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { assetUrl } from '../utils/router'

const slides = [
  {
    id: 'stemcell',
    image: assetUrl('images/slide-1-stemcell.png'),
    eyebrow: 'STEM CELL SPECIALIST · (주)에스티원',
    title: '바이오소재 기반 줄기세포 전문기업',
    desc: '첨생법 대응 GMP 세포처리부터 3차원 오가노이드, 고순도 엑소좀 대량추출, 코스메슈티컬까지 첨단재생의료 전 주기를 선도합니다.',
    tags: ['줄기세포 배양 원천기술', '고순도 엑소좀', '첨단재생의료']
  },
  {
    id: '3dculture',
    image: assetUrl('images/slide-2-3dculture.png'),
    eyebrow: 'CORE TECHNOLOGY · 3D BIOFABRICATION',
    title: '3차원 세포배양 · 나노섬유 융합 핵심기술',
    desc: '전기방사 나노섬유, 3D 바이오프린팅, 유리화 콜라겐 스캐폴드를 결합한 세계 최초 분리형 공배양 플랫폼 Well-INSERT를 자체 개발했습니다.',
    tags: ['전기방사 나노섬유', '3D 바이오프린팅', '유리화 콜라겐']
  },
  {
    id: 'facility',
    image: assetUrl('images/slide-3-facility.png'),
    eyebrow: 'GMP & R&D INFRASTRUCTURE',
    title: 'GMP 세포처리 · 3D 배양제품 생산시설',
    desc: '3D 바이오프린팅 클린룸, 전기방사용 클린룸 및 무혈청 배지·세포처리 설비를 갖춘 부산·김해·대구·양산 4대 R&D·생산 거점을 운영합니다.',
    tags: ['3D 프린팅 클린룸', '전기방사 클린룸', 'GMP 세포처리시설']
  },
  {
    id: 'certifications',
    image: assetUrl('images/slide-4-certifications.png'),
    eyebrow: 'PATENTS & GLOBAL CERTIFICATIONS',
    title: '지식재산권 45건 · ISO 3대 품질인증 보유',
    desc: '한국·미국·유럽·일본 특허 및 상표 45건과 ISO 13485(의료기기)·ISO 9001·ISO 14001 등 30건의 공인 인증·산학협력 네트워크를 확보했습니다.',
    tags: ['특허·상표 45건', 'ISO 13485 · 9001 · 14001', '벤처 · Inno-Biz']
  }
]

const current = ref(0)
let timer = null

const nextSlide = () => {
  current.value = (current.value + 1) % slides.length
}

const prevSlide = () => {
  current.value = (current.value - 1 + slides.length) % slides.length
}

const goTo = (idx) => {
  current.value = idx
  stopTimer()
  startTimer()
}

const startTimer = () => {
  if (timer) return
  timer = setInterval(nextSlide, 5000)
}

const stopTimer = () => {
  if (!timer) return
  clearInterval(timer)
  timer = null
}

onMounted(startTimer)
onUnmounted(stopTimer)
</script>

<style scoped>
.banner-slider-section {
  padding: 96px 0 28px;
  background: #060b14;
}

.banner-slider {
  position: relative;
  width: 100%;
  max-width: 1050px;
  margin: 0 auto;
  aspect-ratio: 3 / 2;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  background: #060b14;
}

.banner-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.75s ease;
  display: flex;
  align-items: center;
}

.banner-slide.active {
  opacity: 1;
  pointer-events: auto;
  z-index: 1;
}

.banner-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
}

.banner-mobile-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(6, 11, 20, 0.92) 0%, rgba(6, 11, 20, 0.72) 42%, rgba(6, 11, 20, 0.08) 76%);
}

.banner-overlay-inner {
  position: relative;
  z-index: 2;
  padding: 0 56px;
}

.banner-copy {
  max-width: 440px;
  padding: 12px 12px 34px 0;
}

.banner-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--neon-cyan);
  margin-bottom: 10px;
}

.banner-title {
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2.5vw, 2.3rem);
  font-weight: 800;
  line-height: 1.24;
  color: #ffffff;
  margin-bottom: 10px;
}

.banner-desc {
  font-size: clamp(0.86rem, 1.15vw, 1rem);
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 14px;
}

.banner-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.banner-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(0, 240, 216, 0.14);
  color: var(--neon-cyan);
  border: 1px solid rgba(0, 240, 216, 0.34);
}

.banner-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 4;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(6, 11, 20, 0.68);
  color: #ffffff;
  font-size: 1.5rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.banner-arrow:hover {
  border-color: var(--neon-cyan);
  color: var(--neon-cyan);
  background: rgba(6, 11, 20, 0.9);
}

.banner-arrow.prev {
  left: 16px;
}

.banner-arrow.next {
  right: 16px;
}

.banner-controls {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(6, 11, 20, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
}

.banner-dots {
  display: flex;
  align-items: center;
  gap: 7px;
}

.banner-dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.35);
  cursor: pointer;
  transition: all 0.25s ease;
}

.banner-dot.active {
  width: 24px;
  background: var(--neon-cyan);
}

.banner-counter {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .banner-slider-section {
    padding: 84px 0 18px;
  }
  .banner-slider {
    border-radius: var(--radius-md);
    min-height: 300px;
  }
  .banner-mobile-scrim {
    background: linear-gradient(180deg, rgba(6, 11, 20, 0.78) 0%, rgba(6, 11, 20, 0.88) 100%);
  }
  .banner-overlay-inner {
    padding: 0 38px;
  }
  .banner-copy {
    max-width: 100%;
    padding: 20px 0 46px;
  }
  .banner-arrow {
    width: 32px;
    height: 32px;
    font-size: 1.2rem;
  }
  .banner-arrow.prev {
    left: 8px;
  }
  .banner-arrow.next {
    right: 8px;
  }
}
</style>
