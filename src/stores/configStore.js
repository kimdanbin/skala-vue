import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useConfigStore = defineStore('config', () => {
  // state
  const unit = ref('celsius')

  // getters
  const unitSymbol = computed(() => (unit.value === 'celsius' ? '℃' : '℉'))
  const isFahrenheit = computed(() => unit.value === 'fahrenheit')

  // actions
  const toggleUnit = () => {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  // 섭씨 원본값을 현재 단위로 변환 (원본 데이터는 건드리지 않음)
  const convertTemp = (celsius) => {
    if (unit.value === 'fahrenheit') {
      return Math.round((celsius * 9) / 5 + 32)
    }
    return celsius
  }

  return { unit, unitSymbol, isFahrenheit, toggleUnit, convertTemp }
})
