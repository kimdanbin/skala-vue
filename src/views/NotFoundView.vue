<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found">
    <h2>404</h2>
    <p>요청하신 페이지를 찾을 수 없습니다.</p>
    <RouterLink to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  padding: 40px 16px;
  text-align: center;
}
</style>