<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'
import {
  fetchWeatherById,
  fetchForecastById,
  toCityItem,
  toDayParts,
  getLocalTime,
  iconUrl,
} from '@/api/weatherApi'
import { fetchAirQuality, toAirItem } from '@/api/airApi'
import { fetchUvIndex, toUvItem } from '@/api/uvApi'
import { explainFeelsLike } from '@/utils/outfitRules'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import OutfitVerdict from '../components/exercise/OutfitVerdict.vue'
import ForecastStrip from '../components/exercise/ForecastStrip.vue'
import AirQualityPanel from '../components/exercise/AirQualityPanel.vue'
import UvIndexPanel from '../components/exercise/UvIndexPanel.vue'

const route = useRoute()
const configStore = useConfigStore()

// 동적 경로 매칭으로 받은 도시 ID
const cityId = route.params.cityId

const cityInfo = ref(null)
const dayParts = ref([])
const air = ref(null)
const uv = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

const loadDetail = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    // 1) 현재 날씨를 먼저 받아야 좌표를 알 수 있다
    const weather = await fetchWeatherById(cityId)
    cityInfo.value = toCityItem(weather)

    // 2) 예보 · 대기질 · 자외선은 서로 무관하므로 동시에 요청
    const { lat, lon } = cityInfo.value
    const [forecast, airData, uvData] = await Promise.all([
      fetchForecastById(cityId),
      fetchAirQuality(lat, lon),
      fetchUvIndex(lat, lon),
    ])

    dayParts.value = toDayParts(forecast)
    air.value = toAirItem(airData)
    uv.value = toUvItem(uvData)
  } catch (error) {
    console.error(error)
    errorMessage.value = '도시 정보를 불러오지 못했습니다.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadDetail()
})

const localTime = computed(() =>
  cityInfo.value ? getLocalTime(cityInfo.value.timezone) : '',
)

const feelsGap = computed(() =>
  cityInfo.value ? explainFeelsLike(cityInfo.value) : null,
)

// 기온·체감 막대 길이 (둘 중 큰 값을 100%로)
const barWidth = (value) => {
  if (!cityInfo.value) return '0%'
  const peak = Math.max(cityInfo.value.temp, cityInfo.value.feelsLike, 1)
  return `${Math.max((value / peak) * 100, 8)}%`
}
</script>

<template>
  <div class="detail">
    <RouterLink to="/" class="back">← 오늘 화면으로</RouterLink>

    <el-skeleton v-if="isLoading" :rows="6" animated />

    <el-alert
      v-else-if="errorMessage"
      :title="errorMessage"
      type="error"
      :closable="false"
      show-icon
    />

    <template v-else-if="cityInfo">
      <header class="head">
        <div>
          <p class="place">
            <span class="country">{{ cityInfo.country }}</span>{{ cityInfo.name }}
          </p>
          <p class="sub">현지 {{ localTime }} · {{ cityInfo.status }}</p>
        </div>
        <img :src="iconUrl(cityInfo.icon, '4x')" :alt="cityInfo.status" class="big-icon" />
      </header>

      <OutfitVerdict
        :city-item="cityInfo"
        :air-level="air ? air.level : null"
        :uv-index="uv ? uv.value : null"
      />

      <BaseDashboardCard
        title="왜 이렇게 느껴질까"
        :subtitle="feelsGap.headline"
      >
        <div class="bars">
          <div class="bar-row">
            <span class="bar-label">기온</span>
            <div class="bar-track">
              <span class="bar actual" :style="{ width: barWidth(cityInfo.temp) }"></span>
            </div>
            <span class="bar-value">
              {{ configStore.convertTemp(cityInfo.temp) }}{{ configStore.unitSymbol }}
            </span>
          </div>
          <div class="bar-row">
            <span class="bar-label">체감</span>
            <div class="bar-track">
              <span class="bar feels" :style="{ width: barWidth(cityInfo.feelsLike) }"></span>
            </div>
            <span class="bar-value strong">
              {{ configStore.convertTemp(cityInfo.feelsLike) }}{{ configStore.unitSymbol }}
            </span>
          </div>
        </div>

        <ul class="reasons">
          <li v-for="reason in feelsGap.reasons" :key="reason">{{ reason }}</li>
        </ul>

        <dl class="facts">
          <div><dt>습도</dt><dd>{{ cityInfo.humidity }}%</dd></div>
          <div><dt>바람</dt><dd>{{ cityInfo.wind }}m/s</dd></div>
          <div><dt>구름</dt><dd>{{ cityInfo.clouds }}%</dd></div>
          <div><dt>기압</dt><dd>{{ cityInfo.pressure }}hPa</dd></div>
        </dl>
      </BaseDashboardCard>

      <BaseDashboardCard
        v-if="dayParts.length"
        title="시간대별 옷차림"
        subtitle="3시간 간격 예보를 아침·낮·저녁·밤으로 묶었습니다."
      >
        <ForecastStrip :parts="dayParts" />
      </BaseDashboardCard>

      <BaseDashboardCard
        v-if="air || uv"
        title="공기와 햇볕"
        subtitle="대기오염은 OpenWeatherMap, 자외선은 Open-Meteo 자료입니다."
      >
        <div class="env-grid">
          <div v-if="air" class="env-box">
            <p class="env-label">대기질</p>
            <AirQualityPanel :air="air" />
          </div>
          <div v-if="uv" class="env-box">
            <p class="env-label">자외선</p>
            <UvIndexPanel :uv="uv" />
          </div>
        </div>
      </BaseDashboardCard>
    </template>
  </div>
</template>

<style scoped>
.back {
  display: inline-block;
  font-size: 13px;
  color: var(--text-muted);
  margin: 8px 0 18px;
}

.back:hover { color: var(--text); }

.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.place { font-size: 40px; font-weight: 800; letter-spacing: -0.04em; }

.country {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--text-faint);
  margin-right: 8px;
  vertical-align: 8px;
}

.sub { font-size: 14px; color: var(--text-muted); margin-top: 4px; }

.big-icon { width: 96px; height: 96px; }

.bars { display: flex; flex-direction: column; gap: 10px; }

.bar-row { display: flex; align-items: center; gap: 12px; }

.bar-label { width: 34px; font-size: 12px; color: var(--text-faint); }

.bar-track {
  flex: 1;
  height: 10px;
  border-radius: 999px;
  background: var(--surface-soft);
  overflow: hidden;
}

.bar { display: block; height: 100%; border-radius: 999px; }
.bar.actual { background: var(--border-strong); }
.bar.feels { background: var(--lv7); }

.bar-value { width: 56px; text-align: right; font-size: 14px; color: var(--text-muted); }
.bar-value.strong { font-weight: 700; color: var(--text); }

.reasons { margin: 16px 0 0; padding-left: 18px; }
.reasons li { font-size: 14px; color: var(--text-muted); line-height: 1.8; }

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
  gap: 14px;
  margin: 18px 0 0;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.env-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 26px;
}

.env-box { display: flex; flex-direction: column; gap: 12px; }

.env-label {
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--text-faint);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.facts dt { font-size: 11px; color: var(--text-faint); margin-bottom: 3px; }
.facts dd { font-size: 17px; font-weight: 700; margin: 0; }

@media (max-width: 720px) {
  .place { font-size: 30px; }
  .big-icon { width: 68px; height: 68px; }
}
</style>
