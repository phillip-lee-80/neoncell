<template>
  <div class="app-root">
    <NavbarSection :current-route="currentRoute" />

    <main :class="{ 'page-shell': currentRoute !== '/' }">
      <!-- Unified Sub-Page Breadcrumb & Sibling Navigation -->
      <div v-if="activeMeta" class="page-subnav-wrap">
        <div class="container page-subnav-bar">
          <div class="page-crumb">
            <a :href="routeHref('/')" @click.prevent="navigate('/')">HOME</a>
            <span>/</span>
            <strong>{{ activeMeta.group }}</strong>
            <span>/</span>
            <span class="page-crumb-cur">{{ activeMeta.label }}</span>
          </div>
          <div v-if="activeMeta.siblings.length > 1" class="subnav-pills">
            <a
              v-for="s in activeMeta.siblings"
              :key="s.route"
              :href="routeHref(s.route)"
              class="pill-btn"
              :class="{ active: currentRoute === s.route }"
              @click.prevent="navigate(s.route)"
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
import { currentRoute, routeCatalog, routeHref, navigate, syncRouteFromLocation } from './utils/router'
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

const activeMeta = computed(() => routeCatalog[currentRoute.value] || null)

onMounted(() => window.addEventListener('popstate', syncRouteFromLocation))
onUnmounted(() => window.removeEventListener('popstate', syncRouteFromLocation))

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
