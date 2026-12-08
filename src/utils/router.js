import { ref } from 'vue'

const RAW_BASE = import.meta.env.BASE_URL || '/'
export const BASE_PREFIX = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE

export const routeCatalog = {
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

export function normalizeRoute(rawPath) {
  if (!rawPath) return '/'
  let path = rawPath
  if (BASE_PREFIX && path.startsWith(BASE_PREFIX)) {
    path = path.slice(BASE_PREFIX.length) || '/'
  }
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1)
  }
  if (!path.startsWith('/')) {
    path = '/' + path
  }
  return routeCatalog[path] ? path : '/'
}

export function routeHref(route) {
  const clean = !route || route === '/' ? '/' : route.startsWith('/') ? route : '/' + route
  return `${BASE_PREFIX}${clean}`
}

export function assetUrl(path) {
  const clean = String(path || '').replace(/^\/+/, '')
  return `${BASE_PREFIX}/${clean}`
}

function detectInitialRoute() {
  if (typeof window === 'undefined') return '/'
  const legacyHash = window.location.hash.replace(/^#/, '')
  if (legacyHash && legacyHash.startsWith('/')) {
    const clean = normalizeRoute(legacyHash)
    window.history.replaceState(null, '', routeHref(clean))
    return clean
  }
  return normalizeRoute(window.location.pathname)
}

export const currentRoute = ref(detectInitialRoute())

export function navigate(route) {
  const clean = normalizeRoute(route)
  if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
    const targetHref = routeHref(clean)
    if (window.location.pathname !== targetHref || window.location.hash) {
      window.history.pushState(null, '', targetHref)
    }
  }
  currentRoute.value = clean
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }
}

export function syncRouteFromLocation() {
  currentRoute.value = normalizeRoute(window.location.pathname)
  window.scrollTo({ top: 0, behavior: 'auto' })
}
