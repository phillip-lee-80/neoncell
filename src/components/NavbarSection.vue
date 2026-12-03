<template>
  <header class="navbar" :class="{ scrolled: isScrolled }">
    <div class="container nav-inner">
      <a href="#top" aria-label="NEON CELL Home">
        <NeonCellLogo variant="dark" :size="38" />
      </a>

      <nav class="nav-links" :class="{ open: mobileOpen }">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="nav-link"
          @click="mobileOpen = false"
        >
          {{ item.label }}
        </a>
        <a
          href="./members.html"
          target="_blank"
          rel="noopener"
          class="nav-link nav-member-link"
          title="승인된 멤버 외 접근 제한"
          @click="mobileOpen = false"
        >
          🔒 메디컬 솔루션 <span class="nav-member-note">승인된 멤버 외 접근 제한</span>
        </a>
        <a href="#partner" class="btn btn-primary btn-sm" @click="mobileOpen = false">
          파트너 도입 문의
        </a>
      </nav>

      <button
        class="nav-toggle"
        type="button"
        aria-label="메뉴 열기"
        @click="mobileOpen = !mobileOpen"
      >
        <span v-if="!mobileOpen">☰</span>
        <span v-else>✕</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NeonCellLogo from './NeonCellLogo.vue'

const isScrolled = ref(false)
const mobileOpen = ref(false)

const navItems = [
  { label: 'BI 시스템', href: '#bi' },
  { label: '엑소좀 사이언스', href: '#science' },
  { label: '더셀젯 기술', href: '#tech' },
  { label: '케어 라인업', href: '#solutions' },
  { label: '뇌파진단 32FX', href: '#qeeg' },
  { label: 'ST1 파트너십', href: '#partner' }
]

const onScroll = () => {
  isScrolled.value = window.scrollY > 24
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
