<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'
import { fetchWeatherById, toCityItem } from '@/api/weatherApi'

const route = useRoute()
const configStore = useConfigStore()

const cityId = route.params.cityId
const cityInfo = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

const loadDetail = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const data = await fetchWeatherById(cityId)
    cityInfo.value = toCityItem(data)
  } catch (error) {
    console.error(error)
    errorMessage.value = '해당 도시 정보를 불러오지 못했습니다.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadDetail()
})

const displayTemp = computed(() => {
  if (!cityInfo.value) return ''
  const rawTemp = cityInfo.value.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
})
</script>

<template>
  <div class="detail">
    <p v-if="isLoading">불러오는 중...</p>
    <p v-else-if="errorMessage">{{ errorMessage }}</p>
    <div v-else-if="cityInfo">
      <img
        :src="`https://openweathermap.org/img/wn/${cityInfo.icon}@2x.png`"
        :alt="cityInfo.status"
      />
      <h2>{{ cityInfo.name }} 상세 기상관측</h2>
      <p>기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
      <p>날씨: {{ cityInfo.status }}</p>
      <p>습도: {{ cityInfo.humidity }}%</p>
      <p>풍속: {{ cityInfo.wind }} m/s</p>
      <p>기압: {{ cityInfo.pressure }} hPa</p>
    </div>

    <RouterLink to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>

<style scoped>
.detail {
  padding: 16px;
  line-height: 1.8;
}
</style>