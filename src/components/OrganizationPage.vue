<template>
  <section class="section page-section">
    <div class="container">
      <div class="section-header center">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          BRAND · ORGANIZATION
        </div>
        <h1 class="section-title">
          ST1 · SUPER CELL <span class="gradient-text">조직도</span>
        </h1>
        <p class="section-desc">
          주식회사 에스티원(ST1) 및 SUPER CELL 사업본부 조직 구성 안내 페이지입니다.
        </p>
      </div>

      <div class="glass-card org-empty-card">
        <div class="org-empty-icon">◇</div>
        <h2 style="font-size: 1.45rem; margin-bottom: 10px;">조직도 콘텐츠 준비 중입니다</h2>
        <p style="font-size: 0.98rem; color: var(--text-secondary); max-width: 480px; margin: 0 auto 26px;">
          최신 조직 개편 및 사업부별 담당 체계를 반영하여 곧 업데이트될 예정입니다.
        </p>
        <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
          <a :href="routeHref('/brand/bi')" class="btn btn-primary btn-sm" @click.prevent="navigate('/brand/bi')">BI 가이드 보기</a>
          <a :href="routeHref('/')" class="btn btn-secondary btn-sm" @click.prevent="navigate('/')">홈으로 돌아가기</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { routeHref, navigate } from '../utils/router'
</script>

<style scoped>
.org-empty-card {
  max-width: 720px;
  margin: 0 auto;
  padding: 64px 28px;
  text-align: center;
  border-style: dashed;
  border-color: rgba(0, 240, 216, 0.3);
}

.org-empty-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 20px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: var(--neon-cyan);
  background: rgba(0, 240, 216, 0.1);
  border: 1px solid rgba(0, 240, 216, 0.32);
}
</style>
