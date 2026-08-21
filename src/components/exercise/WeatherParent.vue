<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import WeatherCard from './WeatherCard.vue'
import SearchBar from './SearchBar.vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import StatusBar from './StatusBar.vue'
import FavoriteToggler from './FavoriteToggler.vue'

// 1.  반응형 상태 관리 (WeatherMockup에서 이미 함)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음', humidity: 45, favorite: false },
  { id: 'city_02', name: '수원', temp: 24, status: '비', humidity: 85, favorite: true },
  { id: 'city_03', name: '부산', temp: 26, status: '구름', humidity: 72, favorite: false },
  { id: 'city_04', name: '나주', temp: 30, status: '맑음', humidity: 92, favorite: true },
])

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
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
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
    </BaseDashboardCard>

    <!-- 7.  -->
    <StatusBar :message="selectedCityInfo" />


  </div>
</template>
