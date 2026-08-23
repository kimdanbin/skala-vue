<script setup>
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { fetchWeatherByCity, toCityItem } from '@/api/weatherApi'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'
import OutfitVerdict from '../components/exercise/OutfitVerdict.vue'
import TempSpectrum from '../components/exercise/TempSpectrum.vue'
import StatusBar from '../components/exercise/StatusBar.vue'
import FavoriteToggler from '../components/exercise/FavoriteToggler.vue'

const router = useRouter()

// 1. 반응형 상태
const weatherList = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const searchQuery = ref('')
const showOnlyFavorites = ref(false)
const focusedCityId = ref('')
const selectedCityInfo = ref('도시를 선택하면 여기에 표시됩니다.')

const cityList = [
  { query: 'Seoul', label: '서울' },
  { query: 'Suwon', label: '수원' },
  { query: 'Busan', label: '부산' },
  { query: 'Naju', label: '나주' },
]

// ── API 호출 ──────────────────────────────
const loadWeather = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const results = await Promise.all(
      cityList.map((city) => fetchWeatherByCity(city.query)),
    )
    weatherList.value = results.map((data, index) => ({
      ...toCityItem(data),
      name: cityList[index].label,
    }))
    if (!focusedCityId.value && weatherList.value.length) {
      focusedCityId.value = weatherList.value[0].id
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = '날씨 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadWeather()
})

// ── 2. 파생 데이터 (computed) ─────────────
const filteredWeatherList = computed(() =>
  weatherList.value.filter((city) => city.name.includes(searchQuery.value)),
)

const visibleWeatherList = computed(() => {
  if (showOnlyFavorites.value) {
    return filteredWeatherList.value.filter((city) => city.favorite)
  }
  return filteredWeatherList.value
})

const focusedCity = computed(
  () =>
    weatherList.value.find((city) => city.id === focusedCityId.value) ??
    weatherList.value[0] ??
    null,
)

const today = computed(() =>
  new Date().toLocaleDateString('ko-KR', {
    month: 'long', day: 'numeric', weekday: 'long',
  }),
)

// ── 이벤트 핸들러 ─────────────────────────
const handleInput = (newQuery) => {
  searchQuery.value = newQuery
}

const selectCity = (cityName) => {
  const found = weatherList.value.find((city) => city.name === cityName)
  if (found) focusedCityId.value = found.id
  selectedCityInfo.value = `${cityName} 기준으로 옷차림을 보여주고 있습니다.`
}

const focusFromSpectrum = (city) => {
  selectCity(city.name)
}

// Programmatic Navigation
const showDetail = (cityId) => {
  router.push('/weather/' + cityId)
}

const toggleFavorite = (city) => {
  city.favorite = !city.favorite
}

const toggleFavoriteFilter = () => {
  showOnlyFavorites.value = !showOnlyFavorites.value
}

// ── 3. 감시자 ─────────────────────────────
watch(selectedCityInfo, (newValue, oldValue) => {
  console.log('상태바 변경:', oldValue, '→', newValue)
})

watchEffect(() => {
  console.log('검색어:', searchQuery.value)
})

watch(showOnlyFavorites, (newValue) => {
  console.log('즐겨찾기 필터:', newValue ? '켜짐' : '꺼짐')
})
</script>

<template>
  <div class="home">
    <header class="page-head">
      <p class="date">{{ today }}</p>
      <h1 class="page-title">오늘 뭐 입지?</h1>
    </header>

    <el-skeleton v-if="isLoading" :rows="5" animated />

    <el-alert
      v-else-if="errorMessage"
      :title="errorMessage"
      type="error"
      :closable="false"
      show-icon
    />

    <template v-else>
      <OutfitVerdict v-if="focusedCity" :city-item="focusedCity" />

      <BaseDashboardCard
        title="도시별 체감온도"
        subtitle="점을 눌러 기준 도시를 바꿀 수 있어요."
      >
        <TempSpectrum
          :cities="weatherList"
          :active-id="focusedCityId"
          @select-city="focusFromSpectrum"
        />
      </BaseDashboardCard>

      <BaseDashboardCard
        title="내 도시"
        :subtitle="`${visibleWeatherList.length} / ${weatherList.length}개 표시 중`"
      >
        <template #actions>
          <FavoriteToggler
            :is-active="showOnlyFavorites"
            @toggle-filter="toggleFavoriteFilter"
          />
          <el-button @click="loadWeather">새로고침</el-button>
        </template>

        <SearchBar :query="searchQuery" @update-query="handleInput" />

        <div v-if="visibleWeatherList.length > 0" class="card-grid">
          <WeatherCard
            v-for="city in visibleWeatherList"
            :key="city.id"
            :city-item="city"
            @select-card="selectCity"
            @click-detail="showDetail"
            @toggle-favorite="toggleFavorite"
          />
        </div>
        <el-empty v-else description="조건에 맞는 도시가 없습니다" />
      </BaseDashboardCard>

      <StatusBar :message="selectedCityInfo" />
    </template>
  </div>
</template>

<style scoped>
.page-head { margin: 8px 0 22px; }

.date { font-size: 13px; color: var(--text-muted); margin-bottom: 6px; }

.page-title {
  font-size: 44px;
  font-weight: 800;
  letter-spacing: -0.045em;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
  margin-top: 18px;
}

@media (max-width: 720px) {
  .page-title { font-size: 32px; }
}
</style>
