<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="notfound">
    <div class="bar"></div>
    <p class="code">404</p>
    <h1 class="title">여기엔 입을 옷이 없어요</h1>
    <p class="desc">
      주소를 다시 확인해 주세요. 찾으시는 도시는 오늘 화면에서 검색할 수 있습니다.
    </p>

    <div class="links">
      <RouterLink to="/"><el-button type="default">오늘 화면으로</el-button></RouterLink>
      <RouterLink to="/guide"><el-button text>기준표 보기</el-button></RouterLink>
    </div>
  </div>
</template>

<style scoped>
.notfound { padding: 80px 0 40px; text-align: center; }

.bar {
  width: 72px;
  height: 9px;
  margin: 0 auto 26px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--lv1), var(--lv3), var(--lv5), var(--lv6), var(--lv8));
  opacity: 0.4;
}

.code {
  font-size: 13px;
  letter-spacing: 0.16em;
  color: var(--text-faint);
  margin-bottom: 8px;
}

.title { font-size: 32px; font-weight: 800; letter-spacing: -0.03em; }

.desc { font-size: 14px; color: var(--text-muted); margin-top: 12px; }

.links { display: flex; justify-content: center; gap: 10px; margin-top: 26px; }
</style>
