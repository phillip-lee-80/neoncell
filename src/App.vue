<template>
  <div class="app-root">
    <NavbarSection :current-route="currentRoute" />

    <main :class="{ 'page-shell': currentRoute !== '/' }">
      <!-- Unified Sub-Page Breadcrumb & Sibling Navigation -->
      <div v-if="activeMeta" class="page-subnav-wrap">
        <div class="container page-subnav-bar">
          <div class="page-crumb">
            <a href="#/">HOME</a>
            <span>/</span>
            <strong>{{ activeMeta.group }}</strong>
            <span>/</span>
            <span class="page-crumb-cur">{{ activeMeta.label }}</span>
          </div>
          <div v-if="activeMeta.siblings.length > 1" class="subnav-pills">
            <a
              v-for="s in activeMeta.siblings"
              :key="s.route"
              :href="'#' + s.route"
              class="pill-btn"
              :class="{ active: currentRoute === s.route }"
            >
              {{ s.label }}
            </a>
          </div>
        </div>
      </div>

      <!-- Routed Pages -->
      <HomePage v-if="currentRoute === '/'" />
      <BrandIdentitySection v-else-if="currentRoute === '/brand/bi'" @notify="showToast" />
      <OrganizationPage v-else-if="currentRoute === '/brand/organization'" />
      <ExosomeScienceSection v-else-if="currentRoute === '/material/exosome'" />
      <MaterialProductPage v-else-if="currentRoute === '/material/articel'" product="articel" />
      <MaterialProductPage v-else-if="currentRoute === '/material/dermapink'" product="dermapink" />
      <MaterialProductPage v-else-if="currentRoute === '/material/winer'" product="winer" />
      <CellJetTechSection v-else-if="currentRoute === '/device/celljet'" />
      <NeuroBrainPage v-else-if="currentRoute === '/device/neurobrain'" />
      <DynamicBalancePage v-else-if="currentRoute === '/device/dynamic-balance'" />
      <PartnerEcosystemSection v-else-if="currentRoute === '/partners'" @notify="showToast" />
      <HomePage v-else />
    </main>

    <FooterSection />

    <transition name="fade">
      <div v-if="toastMsg" class="toast" role="status">
        {{ toastMsg }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import NavbarSection from './components/NavbarSection.vue'
import HomePage from './components/HomePage.vue'
import BrandIdentitySection from './components/BrandIdentitySection.vue'
import OrganizationPage from './components/OrganizationPage.vue'
import ExosomeScienceSection from './components/ExosomeScienceSection.vue'
import MaterialProductPage from './components/MaterialProductPage.vue'
import CellJetTechSection from './components/CellJetTechSection.vue'
import NeuroBrainPage from './components/NeuroBrainPage.vue'
import DynamicBalancePage from './components/DynamicBalancePage.vue'
import PartnerEcosystemSection from './components/PartnerEcosystemSection.vue'
import FooterSection from './components/FooterSection.vue'

const routeCatalog = {
  '/brand/bi': {
    group: 'BRAND',
    label: 'BI',
    siblings: [
      { label: 'BI', route: '/brand/bi' },
      { label: '조직도', route: '/brand/organization' }
    ]
  },
  '/brand/organization': {
    group: 'BRAND',
    label: '조직도',
    siblings: [
      { label: 'BI', route: '/brand/bi' },
      { label: '조직도', route: '/brand/organization' }
    ]
  },
  '/material/exosome': {
    group: 'MATERIAL',
    label: '엑소좀 사이언스',
    siblings: [
      { label: '엑소좀 사이언스', route: '/material/exosome' },
      { label: '아티셀 스킨 리커버리', route: '/material/articel' },
      { label: '더마핑크 멜라닌케어', route: '/material/dermapink' },
      { label: '위너스템셀 · Y존 이너케어', route: '/material/winer' }
    ]
  },
  '/material/articel': {
    group: 'MATERIAL',
    label: '아티셀 스킨 리커버리',
    siblings: [
      { label: '엑소좀 사이언스', route: '/material/exosome' },
      { label: '아티셀 스킨 리커버리', route: '/material/articel' },
      { label: '더마핑크 멜라닌케어', route: '/material/dermapink' },
      { label: '위너스템셀 · Y존 이너케어', route: '/material/winer' }
    ]
  },
  '/material/dermapink': {
    group: 'MATERIAL',
    label: '더마핑크 멜라닌케어',
    siblings: [
      { label: '엑소좀 사이언스', route: '/material/exosome' },
      { label: '아티셀 스킨 리커버리', route: '/material/articel' },
      { label: '더마핑크 멜라닌케어', route: '/material/dermapink' },
      { label: '위너스템셀 · Y존 이너케어', route: '/material/winer' }
    ]
  },
  '/material/winer': {
    group: 'MATERIAL',
    label: '위너스템셀 · Y존 이너케어',
    siblings: [
      { label: '엑소좀 사이언스', route: '/material/exosome' },
      { label: '아티셀 스킨 리커버리', route: '/material/articel' },
      { label: '더마핑크 멜라닌케어', route: '/material/dermapink' },
      { label: '위너스템셀 · Y존 이너케어', route: '/material/winer' }
    ]
  },
  '/device/celljet': {
    group: 'DEVICE',
    label: '더셀젯',
    siblings: [
      { label: '더셀젯', route: '/device/celljet' },
      { label: '뉴로브레인', route: '/device/neurobrain' },
      { label: '다이나믹 밸런스', route: '/device/dynamic-balance' }
    ]
  },
  '/device/neurobrain': {
    group: 'DEVICE',
    label: '뉴로브레인',
    siblings: [
      { label: '더셀젯', route: '/device/celljet' },
      { label: '뉴로브레인', route: '/device/neurobrain' },
      { label: '다이나믹 밸런스', route: '/device/dynamic-balance' }
    ]
  },
  '/device/dynamic-balance': {
    group: 'DEVICE',
    label: '다이나믹 밸런스',
    siblings: [
      { label: '더셀젯', route: '/device/celljet' },
      { label: '뉴로브레인', route: '/device/neurobrain' },
      { label: '다이나믹 밸런스', route: '/device/dynamic-balance' }
    ]
  },
  '/partners': {
    group: 'PARTNERS',
    label: 'B2B 네트워크 & 도입 문의',
    siblings: []
  }
}

const parseHash = () => {
  const raw = window.location.hash.replace(/^#/, '')
  if (!raw || raw === '/' || raw === 'top') return '/'
  if (routeCatalog[raw]) return raw
  return '/'
}

const currentRoute = ref(parseHash())
const activeMeta = computed(() => routeCatalog[currentRoute.value] || null)

const onHashChange = () => {
  currentRoute.value = parseHash()
  window.scrollTo({ top: 0, behavior: 'auto' })
}

onMounted(() => window.addEventListener('hashchange', onHashChange))
onUnmounted(() => window.removeEventListener('hashchange', onHashChange))

const toastMsg = ref('')
let toastTimer = null

const showToast = (msg) => {
  toastMsg.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMsg.value = ''
  }, 2600)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
