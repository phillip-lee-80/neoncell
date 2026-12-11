<template>
  <header class="navbar" :class="{ scrolled: isScrolled || currentRoute !== '/' }">
    <div class="container nav-inner">
      <a :href="routeHref('/')" aria-label="SUPER CELL Home" @click.prevent="go('/')">
        <NeonCellLogo variant="dark" :size="38" />
      </a>

      <nav class="nav-links" :class="{ open: mobileOpen }">
        <div
          v-for="group in menuGroups"
          :key="group.key"
          class="nav-dropdown"
          :class="{ open: openGroup === group.key, active: isGroupActive(group) }"
          @mouseenter="onDesktopEnter(group.key)"
          @mouseleave="onDesktopLeave"
        >
          <button
            type="button"
            class="nav-link nav-dropdown-trigger"
            :class="{ active: isGroupActive(group) }"
            @click="toggleGroup(group.key)"
          >
            {{ group.label }}
            <span class="nav-caret">▾</span>
          </button>

          <div class="nav-dropdown-menu">
            <a
              v-for="child in group.children"
              :key="child.route"
              :href="routeHref(child.route)"
              class="nav-dropdown-item"
              :class="{ active: currentRoute === child.route }"
              @click.prevent="go(child.route)"
            >
              <span>{{ child.label }}</span>
            </a>
          </div>
        </div>

        <a
          :href="routeHref('/partners')"
          class="nav-link"
          :class="{ active: currentRoute === '/partners' }"
          @click.prevent="go('/partners')"
        >
          PARTNERS
        </a>

        <a
          :href="membersUrl"
          target="_blank"
          rel="noopener"
          class="nav-link nav-member-link"
          title="승인된 멤버 외 접근 제한"
          @click="closeAll"
        >
          🔒 메디컬 솔루션 <span class="nav-member-note">승인된 멤버 외 접근 제한</span>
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
import { routeHref, assetUrl, navigate } from '../utils/router'

const props = defineProps({
  currentRoute: {
    type: String,
    default: '/'
  }
})

const isScrolled = ref(false)
const mobileOpen = ref(false)
const openGroup = ref('')
const membersUrl = assetUrl('members.html')

const menuGroups = [
  {
    key: 'brand',
    label: 'BRAND',
    prefix: '/brand/',
    children: [
      { label: 'BI', route: '/brand/bi' },
      { label: '조직도', route: '/brand/organization' }
    ]
  },
  {
    key: 'material',
    label: 'MATERIAL',
    prefix: '/material/',
    children: [
      { label: '엑소좀 사이언스', route: '/material/exosome' },
      { label: '아티셀 스킨 리커버리', route: '/material/articel' },
      { label: '더마핑크 멜라닌케어', route: '/material/dermapink' },
      { label: '위너스템셀 · Y존 이너케어', route: '/material/winer' }
    ]
  },
  {
    key: 'device',
    label: 'DEVICE',
    prefix: '/device/',
    children: [
      { label: '더셀젯', route: '/device/celljet' },
      { label: '뉴로브레인', route: '/device/neurobrain' },
      { label: '다이나믹 밸런스', route: '/device/dynamic-balance' }
    ]
  }
]

const isGroupActive = (group) => props.currentRoute.startsWith(group.prefix)

const onDesktopEnter = (key) => {
  if (window.innerWidth > 1024) openGroup.value = key
}

const onDesktopLeave = () => {
  if (window.innerWidth > 1024) openGroup.value = ''
}

const toggleGroup = (key) => {
  openGroup.value = openGroup.value === key ? '' : key
}

const closeAll = () => {
  mobileOpen.value = false
  openGroup.value = ''
}

const go = (route) => {
  closeAll()
  navigate(route)
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 24
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
