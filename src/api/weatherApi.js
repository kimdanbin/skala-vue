import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// 도시 이름으로 현재 날씨 조회
export const fetchWeatherByCity = async (cityName) => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: { q: cityName, appid: API_KEY, units: 'metric', lang: 'kr' },
  })
  return response.data
}

// 도시 ID로 현재 날씨 조회
export const fetchWeatherById = async (cityId) => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: { id: cityId, appid: API_KEY, units: 'metric', lang: 'kr' },
  })
  return response.data
}

// weather[0].main 값을 앱 내부 분류로 변환
const toCondition = (main) => {
  if (['Rain', 'Drizzle', 'Thunderstorm'].includes(main)) return 'rain'
  if (main === 'Snow') return 'snow'
  if (main === 'Clouds') return 'cloud'
  if (main === 'Clear') return 'clear'
  return 'etc'
}

// API 응답을 앱에서 쓰는 형태로 변환
export const toCityItem = (data) => {
  return {
    id: String(data.id),
    name: data.name,
    country: data.sys?.country ?? '',
    lat: data.coord?.lat ?? 0,
    lon: data.coord?.lon ?? 0,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    tempMin: Math.round(data.main.temp_min),
    tempMax: Math.round(data.main.temp_max),
    status: data.weather[0].description,
    condition: toCondition(data.weather[0].main),
    humidity: data.main.humidity,
    wind: data.wind.speed,
    pressure: data.main.pressure,
    clouds: data.clouds?.all ?? 0,
    visibility: data.visibility ?? 0,
    timezone: data.timezone ?? 0,
    icon: data.weather[0].icon,
    favorite: false,
  }
}

// 도시의 timezone 오프셋(초)으로 현지 시각 문자열 반환
export const getLocalTime = (timezoneOffset, baseMs = Date.now()) => {
  const utcMs = baseMs + new Date().getTimezoneOffset() * 60000
  const local = new Date(utcMs + timezoneOffset * 1000)
  const hh = String(local.getHours()).padStart(2, '0')
  const mm = String(local.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

export const iconUrl = (icon, size = '2x') =>
  `https://openweathermap.org/img/wn/${icon}@${size}.png`

// ── 5일 / 3시간 예보 ──────────────────────
export const fetchForecastById = async (cityId) => {
  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: { id: cityId, appid: API_KEY, units: 'metric', lang: 'kr' },
  })
  return response.data
}

const DAY_PARTS = [
  { key: 'morning', label: '아침', from: 6, to: 11 },
  { key: 'noon', label: '낮', from: 12, to: 17 },
  { key: 'evening', label: '저녁', from: 18, to: 23 },
  { key: 'night', label: '밤·새벽', from: 0, to: 5 },
]

/**
 * 3시간 간격 예보를 아침/낮/저녁/밤 구간으로 묶는다.
 * 각 구간마다 '가장 가까운 미래 시점' 하나를 대표로 쓴다.
 */
export const toDayParts = (forecastData) => {
  const tz = forecastData.city?.timezone ?? 0
  const picked = new Map()

  for (const entry of forecastData.list ?? []) {
    const localHour = new Date((entry.dt + tz) * 1000).getUTCHours()
    const part = DAY_PARTS.find((p) => localHour >= p.from && localHour <= p.to)
    if (!part || picked.has(part.key)) continue

    picked.set(part.key, {
      key: part.key,
      label: part.label,
      hour: localHour,
      temp: Math.round(entry.main.temp),
      feelsLike: Math.round(entry.main.feels_like),
      humidity: entry.main.humidity,
      status: entry.weather[0].description,
      icon: entry.weather[0].icon,
      pop: Math.round((entry.pop ?? 0) * 100),
    })

    if (picked.size === DAY_PARTS.length) break
  }

  // 하루 순서(아침→낮→저녁→밤)로 정렬해 반환
  return DAY_PARTS.map((p) => picked.get(p.key)).filter(Boolean)
}
