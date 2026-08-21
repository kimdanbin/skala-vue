<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

// 1.  반응형 상태 관리 (WeatherMockup에서 이미 함)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음', humidity: 45, favorite: false },
  { id: 'city_02', name: '수원', temp: 24, status: '비', humidity: 85, favorite: true },
  { id: 'city_03', name: '부산', temp: 26, status: '구름', humidity: 72, favorite: false },
  { id: 'city_04', name: '나주', temp: 30, status: '맑음', humidity: 92, favorite: true },
])

const searchQuery = ref('')

const handleInput = (event) => {
  searchQuery.value = event.target.value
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

    <input type="text" :value="searchQuery" @input="handleInput" placeholder="도시 이름 입력" />
    <p>입력한 도시명: <strong>{{ searchQuery }}</strong></p>

    <button @click="showOnlyFavorites = !showOnlyFavorites">
      {{ showOnlyFavorites ? '⭐ 즐겨찾기만 보는 중' : '전체 보는 중' }}
    </button>
    
    <!-- 4. 검색 결과 표시 (Template 영역) -->
    <!-- <div v-if="filteredWeatherList.length > 0"> -->
    <!-- 5. 즐겨찾기 여부를 추가한 검색결과 -->
    <div v-if="visibleWeatherList.length > 0">
      <div
        v-for="city in visibleWeatherList"
        :key="city.id"
        class="card"
        :class="{ sunny: city.status === '맑음', rainy: city.status === '비', cloudy: city.status === '구름' }"
        @click="selectCity(city.name)"
      >
        <p v-if="city.status === '맑음'">☀️</p>
        <p v-else-if="city.status === '비'">🌧️</p>
        <p v-else>☁️</p>

        <h3>{{ city.name }}</h3>
        <p>{{ city.temp }}°C</p>
        <p>{{ city.status }}</p>

        <p v-if="city.temp >= 25">🔥 더움 (25도 이상)</p>
        <p v-else>❄️ 선선함 (25도 미만)</p>

        <p>습도 {{ city.humidity }}%</p>
        <p v-if="city.humidity >= 70">💧 습함</p>

        <button @click.stop="showDetail(city.name, city.status)">상세보기</button>

        <button @click.stop="toggleFavorite(city)">{{ city.favorite ? '⭐' : '☆' }}</button>
      
      </div>
  
    </div>
    <!--  -->
    <p v-else>검색 결과와 일치하는 도시가 없습니다.</p>


    <p>{{ selectedCityInfo }}</p>


  </div>



</template>


<style scoped>
.card {
  padding: 12px;
  margin-bottom: 12px;
  border-radius: 8px;
  cursor: pointer;
}
.sunny { background-color: #fff9db; }
.rainy { background-color: #e7f5ff; }
.cloudy { background-color: #f1f3f5; }
</style>