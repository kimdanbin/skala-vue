<script setup>
import { ref } from 'vue'

// 1. 배열 렌더링 (v-for) 부분
// 5-1. 습도 추가, 5-3. 즐겨찾기 추가
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음', humidity: 45, favorite: false },
  { id: 'city_02', name: '수원', temp: 24, status: '비', humidity: 85, favorite: true },
  { id: 'city_03', name: '부산', temp: 26, status: '구름', humidity: 72, favorite: false },
  { id: 'city_04', name: '나주', temp: 30, status: '맑음', humidity: 92, favorite: true },
])

// 3. 양방향 바인딩 및 한글 처리 (:value, @input) 부분
const searchText = ref('')
const handleInput = (event) => {
  searchText.value = event.target.value
}

// 4. 이벤트 및 수식어 부분
const selectedCity = ref('카드를 클릭해 보세요.')
const selectCity = (cityName) => {
  selectedCity.value = `${cityName}이 선택되었습니다.`
}
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}

// 5-3. 즐겨찾기 기능 추가
const toggleFavorite = (city) => {
  city.favorite = !city.favorite
}

</script>

<template>
  <div>
    <h2>🌤️ Weather Mockup</h2>

    <!-- 3. 양방향 바인딩 및 한글 처리 (:value, @input) -->
    <input type="text" :value="searchText" @input="handleInput" placeholder="도시 이름 입력" />
    <p>입력한 도시명: <strong>{{ searchText }}</strong></p>
    <!-- 여기서 공부 포인트!! -->
    <!-- 밑에 처럼 v-model 쓰면 한글이 한글자가 완성돼야 표시됨 -->
    <!-- <input type="text" v-model="searchText" placeholder="도시 이름 입력" /> -->

    <!-- 1. 배열 렌더링 (v-for) -->
    <!-- <div v-for="city in weatherList" :key="city.id"> -->
    <!-- 4. 이벤트 및 수식어에서 수정 -->
    <!-- <div v-for="city in weatherList" :key="city.id" @click="selectCity(city.name)"> -->
    <!-- 5-2. 날씨에 따라 이모지 추가 -->
    <div
      v-for="city in weatherList"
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

      <!-- 2. 조건부 렌더링 (v-if) -->
      <p v-if="city.temp >= 25">🔥 더움 (25도 이상)</p>
      <p v-else>❄️ 선선함 (25도 미만)</p>

      <!-- 5-1. 습도 추가 -->
      <p>습도 {{ city.humidity }}%</p>
      <p v-if="city.humidity >= 70">💧 습함</p>

      <!-- 4. 이벤트 및 수식어 추가 (.stop 붙여서 버블링 없애기) -->
      <button @click.stop="showDetail(city.name, city.status)">상세보기</button>

      <!-- 5-3. 즐겨찾기 추가 -->
      <button @click.stop="toggleFavorite(city)">{{ city.favorite ? '⭐' : '☆' }}</button>
    </div>

    <!-- 4. 이벤트 및 수식어 추가 -->
    <p>{{ selectedCity }}</p>





  </div>
</template>

<!-- 5-2. 날씨에 따라 스타일 추가 -->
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