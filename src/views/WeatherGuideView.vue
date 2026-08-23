<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'
import { fetchWeatherByCity, toCityItem } from '@/api/weatherApi'
import { OUTFIT_LEVELS, getOutfitLevel } from '@/utils/outfitRules'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'

const configStore = useConfigStore()

const weatherList = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const probeTemp = ref(20)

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
      cityList.map((city) => fetchWeatherByCity(city.query)),
    )
    weatherList.value = results.map((data, index) => ({
      ...toCityItem(data),
      name: cityList[index].label,
    }))
    if (weatherList.value.length) {
      probeTemp.value = weatherList.value[0].feelsLike
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = '도시 정보를 불러오지 못했습니다.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadWeather()
})

// 슬라이더가 가리키는 단계
const probeLevel = computed(() => getOutfitLevel(probeTemp.value))

// 단계별로 지금 어느 도시가 속하는지
const levelRows = computed(() =>
  [...OUTFIT_LEVELS].reverse().map((lv) => ({
    ...lv,
    cities: weatherList.value.filter(
      (city) => getOutfitLevel(city.feelsLike).level === lv.level,
    ),
    active: lv.level === probeLevel.value.level,
  })),
)

// ── 집계 (reduce) ─────────────────────────
const averageFeels = computed(() => {
  if (weatherList.value.length === 0) return '-'
  const total = weatherList.value.reduce((sum, city) => sum + city.feelsLike, 0)
  return configStore.convertTemp(Math.round(total / weatherList.value.length))
})

const thickestCity = computed(() => {
  if (weatherList.value.length === 0) return null
  return weatherList.value.reduce((min, city) =>
    city.feelsLike < min.feelsLike ? city : min,
  )
})

const thinnestCity = computed(() => {
  if (weatherList.value.length === 0) return null
  return weatherList.value.reduce((max, city) =>
    city.feelsLike > max.feelsLike ? city : max,
  )
})
</script>

<template>
  <div class="guide">
    <header class="page-head">
      <p class="eyebrow">기준표</p>
      <h1 class="page-title">체감온도 8단계</h1>
      <p class="page-sub">
        WearCast는 기온이 아니라 체감온도로 옷차림을 정합니다.
      </p>
    </header>

    <el-skeleton v-if="isLoading" :rows="6" animated />

    <el-alert
      v-else-if="errorMessage"
      :title="errorMessage"
      type="error"
      :closable="false"
      show-icon
    />

    <template v-else>
      <BaseDashboardCard
        title="온도를 움직여 보세요"
        :subtitle="`${probeTemp}° 라면 ${probeLevel.title} — ${probeLevel.summary}`"
      >
        <el-slider
          v-model="probeTemp"
          :min="-10"
          :max="40"
          :step="1"
          show-stops
          :marks="{ '-10': '-10°', 0: '0°', 10: '10°', 20: '20°', 30: '30°', 40: '40°' }"
        />
      </BaseDashboardCard>

      <BaseDashboardCard
        title="단계별 옷차림"
        subtitle="지금 내 도시가 어느 칸에 있는지 함께 표시됩니다."
      >
        <ul class="level-list">
          <li
            v-for="row in levelRows"
            :key="row.level"
            class="level-row"
            :class="[`tone-${row.tone}`, { active: row.active }]"
          >
            <div class="range-col">
              <span class="range">{{ row.range }}</span>
              <span class="name">{{ row.title }}</span>
            </div>

            <div class="body-col">
              <p class="summary">{{ row.summary }}</p>
              <div class="items">
                <el-tag
                  v-for="item in row.items"
                  :key="item"
                  class="item"
                  effect="plain"
                  size="small"
                  round
                >{{ item }}</el-tag>
              </div>
            </div>

            <div class="city-col">
              <span v-for="city in row.cities" :key="city.id" class="city-pin">
                {{ city.name }} {{ city.feelsLike }}°
              </span>
            </div>
          </li>
        </ul>
      </BaseDashboardCard>

      <BaseDashboardCard title="내 도시 요약">
        <dl class="stats">
          <div>
            <dt>평균 체감온도</dt>
            <dd>{{ averageFeels }}{{ configStore.unitSymbol }}</dd>
          </div>
          <div>
            <dt>가장 두껍게 입을 곳</dt>
            <dd class="text">{{ thickestCity ? thickestCity.name : '-' }}</dd>
          </div>
          <div>
            <dt>가장 얇게 입어도 될 곳</dt>
            <dd class="text">{{ thinnestCity ? thinnestCity.name : '-' }}</dd>
          </div>
          <div>
            <dt>등록 도시</dt>
            <dd>{{ weatherList.length }}</dd>
          </div>
        </dl>
      </BaseDashboardCard>

      <RouterLink to="/" class="back">← 오늘 화면으로</RouterLink>
    </template>
  </div>
</template>

<style scoped>
.page-head { margin: 8px 0 22px; }

.eyebrow { font-size: 12px; letter-spacing: 0.1em; color: var(--text-faint); }

.page-title {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.04em;
  margin-top: 4px;
}

.page-sub { font-size: 14px; color: var(--text-muted); margin-top: 8px; }

.level-list { list-style: none; padding: 0; margin: 0; }

.level-row {
  display: grid;
  grid-template-columns: 96px 1fr 130px;
  gap: 16px;
  align-items: center;
  padding: 14px 14px;
  border-left: 4px solid var(--tone);
  border-bottom: 1px solid var(--border);
  transition: background 0.18s;
}

.level-row:last-child { border-bottom: none; }

.level-row.active { background: color-mix(in srgb, var(--tone) 9%, transparent); }

.range { display: block; font-size: 14px; font-weight: 700; color: var(--tone); }
.name { font-size: 12px; color: var(--text-faint); }

.summary { font-size: 14px; font-weight: 600; margin-bottom: 6px; }

.items { display: flex; flex-wrap: wrap; gap: 5px; }

.item {
  --el-tag-bg-color: transparent;
  --el-tag-border-color: var(--border);
  --el-tag-text-color: var(--text-muted);
  font-family: var(--font-app);
}

.city-col { display: flex; flex-direction: column; gap: 4px; align-items: flex-end; }

.city-pin {
  font-size: 12px;
  font-weight: 600;
  color: var(--tone);
  padding: 2px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tone) 13%, transparent);
  white-space: nowrap;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 18px;
  margin: 0;
}

.stats dt { font-size: 12px; color: var(--text-faint); margin-bottom: 5px; }
.stats dd { font-size: 26px; font-weight: 700; margin: 0; }
.stats .text { font-size: 22px; }

.back { display: inline-block; font-size: 13px; color: var(--text-muted); }
.back:hover { color: var(--text); }

@media (max-width: 720px) {
  .level-row { grid-template-columns: 1fr; gap: 8px; }
  .city-col { flex-direction: row; align-items: flex-start; }
  .page-title { font-size: 30px; }
}
</style>
