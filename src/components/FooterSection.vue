<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a :href="routeHref('/')" aria-label="SUPER CELL Home" @click.prevent="navigate('/')">
            <NeonCellLogo variant="dark" :size="40" />
          </a>
          <p style="font-size: 0.88rem; color: var(--text-muted); margin-top: 16px; max-width: 340px; line-height: 1.7;">
            SUPER CELL은 세포배양 원천기술 기반 재생의료 기업 주식회사 에스티원(ST1)이 선보이는
            차세대 재생 바이오 통합 브랜드입니다.
          </p>
        </div>

        <div>
          <div style="font-weight: 700; font-size: 1rem; margin-bottom: 12px; color: var(--text-primary);">
            주식회사 에스티원 (ST1 INC.)
          </div>
          <div style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.9;">
            대표자: 윤용준 · Tel: <a href="tel:055-322-3602" style="color: var(--neon-cyan);">055-322-3602</a><br />
            Email: <a href="mailto:sales2@artipore.com" style="color: var(--neon-cyan);">sales2@artipore.com</a><br />
            본사: 부산시 기장군 정관읍 용수공단2길 41<br />
            연구소·공장: 경남 김해시 주촌면 소망길 88 메디컬센터 201/202/501/502
          </div>
        </div>

        <div>
          <div style="font-weight: 700; font-size: 0.96rem; margin-bottom: 12px; color: var(--text-primary);">
            Sitemap &amp; Channels
          </div>
          <div class="footer-sitemap">
            <a :href="routeHref('/brand/bi')" @click.prevent="navigate('/brand/bi')">BRAND · BI</a>
            <a :href="routeHref('/brand/organization')" @click.prevent="navigate('/brand/organization')">BRAND · 조직도</a>
            <a :href="routeHref('/material/exosome')" @click.prevent="navigate('/material/exosome')">엑소좀 사이언스</a>
            <a :href="routeHref('/material/articel')" @click.prevent="navigate('/material/articel')">아티셀 스킨 리커버리</a>
            <a :href="routeHref('/material/dermapink')" @click.prevent="navigate('/material/dermapink')">더마핑크 멜라닌케어</a>
            <a :href="routeHref('/material/winer')" @click.prevent="navigate('/material/winer')">위너스템셀 · Y존</a>
            <a :href="routeHref('/device/celljet')" @click.prevent="navigate('/device/celljet')">더셀젯</a>
            <a :href="routeHref('/device/neurobrain')" @click.prevent="navigate('/device/neurobrain')">뉴로브레인</a>
            <a :href="routeHref('/device/dynamic-balance')" @click.prevent="navigate('/device/dynamic-balance')">다이나믹 밸런스</a>
            <a :href="routeHref('/partners')" @click.prevent="navigate('/partners')">PARTNERS</a>
          </div>
          <div style="font-size: 0.84rem; color: var(--text-muted); line-height: 1.8; margin-top: 12px;">
            Web: <a href="http://www.st-1.co.kr" target="_blank" rel="noopener" style="color: var(--neon-cyan);">www.st-1.co.kr</a> ·
            <a href="http://www.artipore.com" target="_blank" rel="noopener" style="color: var(--neon-cyan);">www.artipore.com</a>
          </div>
        </div>
      </div>

      <div style="border-top: 1px solid var(--border-subtle); padding-top: 24px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 0.8rem; color: var(--text-muted);">
        <span>© 2026 ST1 INC. · SUPER CELL. All rights reserved.</span>
        <span>Regenerative Bio × AI-Driven Anti-Aging Platform</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import NeonCellLogo from './NeonCellLogo.vue'
import { routeHref, navigate } from '../utils/router'
</script>
