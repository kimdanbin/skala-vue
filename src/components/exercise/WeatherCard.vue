<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  cityItem: Object
})

defineEmits(['select-card', 'click-detail', 'toggle-favorite'])

const configStore = useConfigStore()

const displayTemp = computed(() => {
  const rawTemp = props.cityItem.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
})
</script>

<template>
  <el-card
  shadow="hover"
    :class="{
      rainy: cityItem.status.includes('비'),
      cloudy: cityItem.status.includes('구름') || cityItem.status.includes('흐림'),
      sunny: cityItem.status.includes('맑음'),
    }"
    @click="$emit('select-card', cityItem.name)"
  >
    <img
      :src="`https://openweathermap.org/img/wn/${cityItem.icon}@2x.png`"
      :alt="cityItem.status"
      class="weather-icon"
    />

    <h3>{{ cityItem.name }}</h3>
    <!-- <p>{{ cityItem.temp }}°C</p> -->
    <p>{{ displayTemp }}{{ configStore.unitSymbol }}</p>
    <p>{{ cityItem.status }}</p>

    <p v-if="cityItem.temp >= 25">🔥 더움 (25도 이상)</p>
    <p v-else>❄️ 선선함 (25도 미만)</p>

    <p>습도 {{ cityItem.humidity }}%</p>
    <p v-if="cityItem.humidity >= 70">💧 습함</p>

    <el-button size="small" @click.stop="$emit('click-detail', cityItem.id)">상세보기</el-button>
    <!-- <button @click.stop="$emit('click-detail', cityItem.name, cityItem.status)">상세보기</button> -->
    <el-button size="small" @click.stop="$emit('toggle-favorite', cityItem)">{{ cityItem.favorite ? '⭐' : '☆' }}</el-button>
  </el-card>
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
.cloudy { background-color: #dce0e5; }

.weather-icon {
  width: 50px;
  height: 50px;
}
</style>