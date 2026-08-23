<script setup>
import { RouterLink, RouterView } from 'vue-router'

import UnitToggler from './components/exercise/UnitToggler.vue'
import ThemeToggler from './components/exercise/ThemeToggler.vue'

// 브랜드 이름은 이 두 줄만 바꾸면 전체에 반영됩니다.
const BRAND = 'WearCast'
const TAGLINE = '체감온도로 고르는 오늘의 옷'
</script>

<template>
  <div class="shell">
    <header class="top">
      <RouterLink to="/" class="brand">
        <span class="mark"></span>
        <span class="name">{{ BRAND }}</span>
        <span class="tagline">{{ TAGLINE }}</span>
      </RouterLink>

      <nav class="nav">
        <RouterLink to="/">오늘</RouterLink>
        <RouterLink to="/guide">기준표</RouterLink>
        <RouterLink to="/about">소개</RouterLink>
      </nav>

      <div class="tools">
        <UnitToggler />
        <ThemeToggler />
      </div>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.top {
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 20px 0 18px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--border);
}

.brand { display: flex; align-items: center; gap: 9px; }

.mark {
  width: 34px;
  height: 9px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--lv1), var(--lv3), var(--lv5), var(--lv6), var(--lv8)
  );
}

.name { font-size: 18px; font-weight: 800; letter-spacing: -0.02em; }

.tagline { font-size: 12px; color: var(--text-faint); }

.nav { display: flex; gap: 20px; margin-left: 8px; }

.nav a {
  font-size: 14px;
  color: var(--text-muted);
  padding: 4px 0;
  border-bottom: 2px solid transparent;
}

.nav a:hover { color: var(--text); }

.nav a.router-link-active {
  color: var(--text);
  font-weight: 600;
  border-bottom-color: var(--text);
}

.tools { display: flex; gap: 7px; margin-left: auto; }

@media (max-width: 760px) {
  .top { flex-wrap: wrap; gap: 14px; }
  .tagline { display: none; }
}
</style>
