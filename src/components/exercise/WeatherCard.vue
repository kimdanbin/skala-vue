<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useConfigStore } from '@/stores/configStore'
import { getLocalTime, iconUrl } from '@/api/weatherApi'
import { getOutfitLevel } from '@/utils/outfitRules'

const props = defineProps({
  cityItem: Object,
})

defineEmits(['select-card', 'click-detail', 'toggle-favorite'])

const configStore = useConfigStore()

// 212p 제시 코드: 원본은 섭씨로 두고 표시할 때만 변환
const displayTemp = computed(() => {
  const rawTemp = props.cityItem.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
})

const level = computed(() => getOutfitLevel(props.cityItem.feelsLike))

// 현지 시각 (1분마다 갱신)
const nowMs = ref(Date.now())
let timer = null
onMounted(() => {
  timer = setInterval(() => (nowMs.value = Date.now()), 60000)
})
onUnmounted(() => clearInterval(timer))

const localTime = computed(() => getLocalTime(props.cityItem.timezone, nowMs.value))
</script>

<template>
  <el-card
    class="weather-card"
    :class="`tone-${level.tone}`"
    shadow="never"
    :body-style="{ padding: '0' }"
    @click="$emit('select-card', cityItem.name)"
  >
    <div class="tone-bar"></div>

    <div class="card-inner">
      <header class="head">
        <div>
          <p class="place">
            <span class="country">{{ cityItem.country }}</span>{{ cityItem.name }}
          </p>
          <p class="time">현지 {{ localTime }} · {{ cityItem.status }}</p>
        </div>
        <el-button
          class="star"
          text
          circle
          :aria-label="cityItem.favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'"
          @click.stop="$emit('toggle-favorite', cityItem)"
        >
          {{ cityItem.favorite ? '★' : '☆' }}
        </el-button>
      </header>

      <div class="temps">
        <div class="feels-block">
          <span class="feels">{{ configStore.convertTemp(cityItem.feelsLike) }}<i>{{ configStore.unitSymbol }}</i></span>
          <span class="feels-cap">체감</span>
        </div>
        <img :src="iconUrl(cityItem.icon)" :alt="cityItem.status" class="icon" />
      </div>

      <p class="advice">{{ level.summary }}</p>

      <div class="meta">
        <span>기온 {{ displayTemp }}{{ configStore.unitSymbol }}</span>
        <span>습도 {{ cityItem.humidity }}%</span>
        <span>바람 {{ cityItem.wind }}m/s</span>
      </div>

      <el-button class="detail" @click.stop="$emit('click-detail', cityItem.id)">
        무엇을 입을지 보기
      </el-button>
    </div>
  </el-card>
</template>

<style scoped>
.weather-card {
  cursor: pointer;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  transition: border-color 0.18s, transform 0.18s;
}

.weather-card:hover {
  border-color: var(--tone);
  transform: translateY(-2px);
}

.tone-bar { height: 4px; background: var(--tone); }

.card-inner { padding: 16px 18px 18px; }

.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }

.place { font-size: 17px; font-weight: 700; }

.country {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--tone);
  margin-right: 5px;
  vertical-align: 2px;
}

.time { font-size: 12px; color: var(--text-faint); margin-top: 2px; }

.star { font-size: 17px; color: var(--tone); }

.temps { display: flex; align-items: center; justify-content: space-between; margin: 10px 0 2px; }

.feels-block { display: flex; align-items: baseline; gap: 6px; }

.feels { font-size: 38px; font-weight: 700; line-height: 1; letter-spacing: -0.03em; }
.feels i { font-size: 17px; font-style: normal; color: var(--text-muted); }

.feels-cap { font-size: 12px; color: var(--text-faint); }

.icon { width: 52px; height: 52px; margin-right: -6px; }

.advice {
  font-size: 14px;
  font-weight: 600;
  color: var(--tone);
  margin-bottom: 12px;
}

.meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 0;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-muted);
}

.detail { width: 100%; margin-top: 4px; }
</style>
