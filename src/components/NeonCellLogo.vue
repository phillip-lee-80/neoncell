<template>
  <div class="nc-logo" :class="[`variant-${variant}`, { 'icon-only': iconOnly }]">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="SUPER CELL Symbol Mark"
    >
      <defs>
        <linearGradient :id="`ncGrad-${uid}`" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" :stop-color="primaryStroke" />
          <stop offset="55%" :stop-color="midStroke" />
          <stop offset="100%" :stop-color="secondaryStroke" />
        </linearGradient>
        <radialGradient :id="`ncCore-${uid}`" cx="50%" cy="50%" r="50%">
          <stop offset="0%" :stop-color="coreColor" stop-opacity="1" />
          <stop offset="65%" :stop-color="primaryStroke" stop-opacity="0.45" />
          <stop offset="100%" :stop-color="primaryStroke" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Outer Hexagonal Cellular Matrix -->
      <path
        d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
        :stroke="`url(#ncGrad-${uid})`"
        stroke-width="2.2"
        stroke-linejoin="round"
        fill="none"
      />

      <!-- Inner Exosome Double-Ring Membrane (C-Arc) -->
      <path
        d="M44.5 22.5C41.4 18.2 36.9 15.8 31.8 15.8C22.9 15.8 15.8 23 15.8 32C15.8 41 22.9 48.2 31.8 48.2C36.9 48.2 41.4 45.8 44.5 41.5"
        :stroke="`url(#ncGrad-${uid})`"
        stroke-width="2.6"
        stroke-linecap="round"
      />

      <!-- Precision Jet Pulse & S-Core Axis -->
      <path
        d="M37.5 25.5C36.2 24 34.2 23.5 31.8 23.5C28.4 23.5 26 25.2 26 27.6C26 30.2 28.6 31.2 32.2 32C35.8 32.8 38.2 34 38.2 36.8C38.2 39.4 35.6 41 32 41C29.4 41 27.3 40.2 25.8 38.6"
        :stroke="wordmarkColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.92"
      />

      <!-- Luminous Bio-Nucleus Glow -->
      <circle cx="32" cy="32" r="10" :fill="`url(#ncCore-${uid})`" />
      <circle cx="32" cy="32" r="3.2" :fill="coreColor" />

      <!-- 3 Nano-Exosome Orbit Nodes -->
      <circle cx="56" cy="18" r="2.6" :fill="primaryStroke" />
      <circle cx="8" cy="46" r="2.6" :fill="secondaryStroke" />
      <circle cx="44.5" cy="22.5" r="2.2" :fill="accentDot" />
    </svg>

    <div v-if="!iconOnly" class="nc-wordmark-wrap">
      <div class="nc-wordmark" :style="{ color: wordmarkColor, fontSize: `${Math.round(size * 0.44)}px` }">
        SUPER<span class="nc-cell-accent" :style="{ color: accentTextColor }">CELL</span>
      </div>
      <div v-if="showSub" class="nc-sub" :style="{ color: subColor }">
        BY ST1 · BIO REGENERATION
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'dark' // 'dark' | 'light' | 'accent'
  },
  size: {
    type: Number,
    default: 42
  },
  iconOnly: {
    type: Boolean,
    default: false
  },
  showSub: {
    type: Boolean,
    default: true
  }
})

const uid = Math.random().toString(36).slice(2, 8)

const primaryStroke = computed(() => {
  if (props.variant === 'light') return '#009E92'
  if (props.variant === 'accent') return '#041017'
  return '#00F0D8'
})

const midStroke = computed(() => {
  if (props.variant === 'light') return '#5B42E6'
  if (props.variant === 'accent') return '#0B1322'
  return '#38BDF8'
})

const secondaryStroke = computed(() => {
  if (props.variant === 'light') return '#7B61FF'
  if (props.variant === 'accent') return '#041017'
  return '#7B61FF'
})

const coreColor = computed(() => {
  if (props.variant === 'light') return '#00B8A9'
  if (props.variant === 'accent') return '#041017'
  return '#00F0D8'
})

const accentDot = computed(() => {
  if (props.variant === 'accent') return '#041017'
  return '#FF4D8D'
})

const wordmarkColor = computed(() => {
  if (props.variant === 'light' || props.variant === 'accent') return '#060B14'
  return '#F4F8FC'
})

const accentTextColor = computed(() => {
  if (props.variant === 'light') return '#009E92'
  if (props.variant === 'accent') return '#041017'
  return '#00F0D8'
})

const subColor = computed(() => {
  if (props.variant === 'light') return '#546880'
  if (props.variant === 'accent') return 'rgba(4, 16, 23, 0.72)'
  return '#7B92AE'
})
</script>

<style scoped>
.nc-logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  user-select: none;
  max-width: 100%;
}

.nc-wordmark-wrap {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
  min-width: 0;
}

.nc-wordmark {
  font-family: var(--font-display);
  font-weight: 800;
  letter-spacing: 0.14em;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nc-cell-accent {
  font-weight: 400;
}

.nc-sub {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.2em;
  margin-top: 3px;
}

@media (max-width: 480px) {
  .nc-logo {
    gap: 8px;
  }
  .nc-logo svg {
    max-width: 46px;
    max-height: 46px;
  }
  .nc-wordmark {
    letter-spacing: 0.08em;
    font-size: 1.2rem !important;
  }
  .nc-sub {
    letter-spacing: 0.1em;
    font-size: 8px;
  }
}
</style>
