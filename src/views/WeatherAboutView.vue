<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="about">
    <h2>ℹ️ 서비스 소개</h2>
    <p>이 서비스는 주요 도시의 날씨 정보를 한눈에 보여주는 대시보드입니다.</p>
    <p>도시를 검색하거나 즐겨찾기에 추가하여 원하는 지역의 날씨를 빠르게 확인할 수 있습니다.</p>

    <RouterLink to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>

<style scoped>
.about {
  padding: 16px;
  line-height: 1.7;
}
</style>