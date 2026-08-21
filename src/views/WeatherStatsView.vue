<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const mockWeatherData = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음', humidity: 45, favorite: false },
  { id: 'city_02', name: '수원', temp: 24, status: '비', humidity: 85, favorite: true },
  { id: 'city_03', name: '부산', temp: 26, status: '구름', humidity: 72, favorite: false },
  { id: 'city_04', name: '나주', temp: 30, status: '맑음', humidity: 92, favorite: true },
])

const cityCount = computed(() => mockWeatherData.value.length)

const averageTemp = computed(() => {
  const total = mockWeatherData.value.reduce((sum, city) => sum + city.temp, 0)
  return (total / mockWeatherData.value.length).toFixed(1)
})

const hottestCity = computed(() => {
  return mockWeatherData.value.reduce((max, city) => (city.temp > max.temp ? city : max))
})

const coldestCity = computed(() => {
  return mockWeatherData.value.reduce((min, city) => (city.temp < min.temp ? city : min))
})

const favoriteCount = computed(() => {
  return mockWeatherData.value.filter((city) => city.favorite).length
})
</script>

<template>
  <div class="stats">
    <h2>📊 날씨 통계</h2>

    <ul>
      <li>등록 도시 수: <strong>{{ cityCount }}곳</strong></li>
      <li>평균 기온: <strong>{{ averageTemp }}°C</strong></li>
      <li>가장 더운 도시: <strong>{{ hottestCity.name }} ({{ hottestCity.temp }}°C)</strong></li>
      <li>가장 선선한 도시: <strong>{{ coldestCity.name }} ({{ coldestCity.temp }}°C)</strong></li>
      <li>즐겨찾기: <strong>{{ favoriteCount }}곳</strong></li>
    </ul>

    <RouterLink to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>

<style scoped>
.stats {
  padding: 16px;
  line-height: 2;
}

.stats ul {
  list-style: none;
  padding: 0;
}
</style>