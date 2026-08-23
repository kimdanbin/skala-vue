import axios from 'axios'

/**
 * Open-Meteo 자외선 지수 API
 * - API 키 불필요, CORS 허용, 무료
 * - OpenWeatherMap 외의 '기타 외부 API' (과제 230p 요구사항 3)
 */
const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

export const fetchUvIndex = async (lat, lon) => {
  const response = await axios.get(BASE_URL, {
    params: {
      latitude: lat,
      longitude: lon,
      current: 'uv_index',
      daily: 'uv_index_max',
      timezone: 'auto',
      forecast_days: 1,
    },
  })
  return response.data
}

// WHO 자외선 지수 구간
const UV_LEVELS = [
  { max: 2, label: '낮음', tone: 'lv4', advice: '자외선 대비는 크게 신경 쓰지 않아도 됩니다.' },
  { max: 5, label: '보통', tone: 'lv5', advice: '한낮에 오래 있을 거라면 선크림을 발라두세요.' },
  { max: 7, label: '높음', tone: 'lv6', advice: '선크림과 선글라스를 챙기는 게 좋습니다.' },
  { max: 10, label: '매우 높음', tone: 'lv7', advice: '모자나 긴소매로 피부를 가려 주세요.' },
  { max: Infinity, label: '위험', tone: 'lv8', advice: '한낮 외출은 피하는 편이 안전합니다.' },
]

export const toUvItem = (data) => {
  // 현재값이 없으면 오늘 최대값으로 대체한다 (밤 시간대 등)
  const current = data.current?.uv_index
  const dailyMax = data.daily?.uv_index_max?.[0]
  const raw = current ?? dailyMax

  if (raw === undefined || raw === null) return null

  const value = Math.round(raw * 10) / 10
  const level = UV_LEVELS.find((lv) => value <= lv.max)

  return {
    value,
    dailyMax: dailyMax != null ? Math.round(dailyMax * 10) / 10 : null,
    isCurrent: current !== undefined && current !== null,
    label: level.label,
    tone: level.tone,
    advice: level.advice,
  }
}
