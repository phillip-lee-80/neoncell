<template>
  <div class="app-root">
    <NavbarSection />
    <main>
      <HeroSection />
      <BrandIdentitySection @notify="showToast" />
      <ExosomeScienceSection />
      <CellJetTechSection />
      <CareLineupSection />
      <QeegBrainSection />
      <PartnerEcosystemSection @notify="showToast" />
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
import { ref } from 'vue'
import NavbarSection from './components/NavbarSection.vue'
import HeroSection from './components/HeroSection.vue'
import BrandIdentitySection from './components/BrandIdentitySection.vue'
import ExosomeScienceSection from './components/ExosomeScienceSection.vue'
import CellJetTechSection from './components/CellJetTechSection.vue'
import CareLineupSection from './components/CareLineupSection.vue'
import QeegBrainSection from './components/QeegBrainSection.vue'
import PartnerEcosystemSection from './components/PartnerEcosystemSection.vue'
import FooterSection from './components/FooterSection.vue'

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
