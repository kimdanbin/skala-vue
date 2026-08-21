<script setup>
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { fetchWeatherByCity, toCityItem } from '@/api/weatherApi'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'
import StatusBar from '../components/exercise/StatusBar.vue'
import FavoriteToggler from '../components/exercise/FavoriteToggler.vue'


const router = useRouter()

// 1.  반응형 상태 관리 (WeatherMockup에서 이미 함)
const weatherList = ref([])

const isLoading = ref(false)
const errorMessage = ref('')

const cityList = [
  { query: 'Seoul', label: '서울' },
  { query: 'Suwon', label: '수원' },
  { query: 'Busan', label: '부산' },
  { query: 'Naju', label: '나주' },
]


const loadWeather = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const results = await Promise.all(
      cityList.map((city) => fetchWeatherByCity(city.query))
    )
    weatherList.value = results.map((data, index) => ({
    ...toCityItem(data),
    name: cityList[index].label,
    }))
    } catch (error) {
        console.error(error)
        errorMessage.value = '날씨 정보를 불러오지 못했습니다.'
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
  loadWeather()
})

const searchQuery = ref('')

// 3. 수정
  const handleInput = (newQuery) => {
  //   searchQuery.value = event.target.value
  searchQuery.value = newQuery
}


// 5. 즐겨찾기 한 것만 보기
const showOnlyFavorites = ref(false)

// 2. 검색 도시 (computed 활용)
const filteredWeatherList = computed(() => {
  return weatherList.value.filter((city) => city.name.includes(searchQuery.value))
})
const selectedCityInfo = ref('카드를 클릭해 보세요.')
const selectCity = (cityName) => {
  selectedCityInfo.value = `${cityName}이 선택되었습니다.`
}


// const showDetail = (cityName, status) => {
//   window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
// }
// -> 교체
const showDetail = (cityId) => {
  router.push('/weather/' + cityId)
}


const toggleFavorite = (city) => {
  city.favorite = !city.favorite
}

// 7. 
const toggleFavoriteFilter = () => {
  showOnlyFavorites.value = !showOnlyFavorites.value
}

// 3. 반응형 변수 변화 감시 (watch, watchEffect)
watch(selectedCityInfo, (newValue, oldValue) => {
  console.log('상태바 변경: ', oldValue, '→', newValue)
})
watchEffect(() => {
  console.log('검색어: ', searchQuery.value)
})

// 5. 즐겨찾기를 포함한 보여주기 결과
const visibleWeatherList = computed(() => {
  if (showOnlyFavorites.value) {
    return filteredWeatherList.value.filter((city) => city.favorite)
  }
  return filteredWeatherList.value
})
// 5. 즐겨찾기 했는지 감지하기
watch(showOnlyFavorites, (newValue) => {
  console.log('즐겨찾기 필터:', newValue ? '켜짐' : '꺼짐')
})

</script>

<template>
  <div>
    <h2>🌤️ Weather Mockup</h2>

    <!-- 3.  -->
    <BaseDashboardCard title="도시 검색">
      <SearchBar :query="searchQuery" @update-query="handleInput" />

      <!--  -->
      <FavoriteToggler :is-active="showOnlyFavorites" @toggle-filter="toggleFavoriteFilter" />
    
    </BaseDashboardCard>
      

    <BaseDashboardCard title="날씨 현황">
        <p v-if="isLoading">날씨 정보를 불러오는 중...</p>
        <p v-else-if="errorMessage">{{ errorMessage }}</p>
        <template v-else>
            <div v-if="visibleWeatherList.length > 0">
                <!-- 4.  -->
                <WeatherCard
                v-for="city in visibleWeatherList" 
                :key="city.id" 
                :city-item="city"
                @select-card="selectCity"
                @click-detail="showDetail"
                @toggle-favorite="toggleFavorite"
                />
            </div>
            <!--  -->
            <p v-else>검색 결과와 일치하는 도시가 없습니다.</p>
      </template>
    </BaseDashboardCard>

    <!-- 7.  -->
    <StatusBar :message="selectedCityInfo" />


  </div>
</template>
