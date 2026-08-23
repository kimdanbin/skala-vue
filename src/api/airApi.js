import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

const AQI_LABELS = ['', '좋음', '보통', '나쁨', '매우 나쁨', '최악']

/** 좌표 기준 대기오염 정보 조회 (OpenWeatherMap Air Pollution API) */
export const fetchAirQuality = async (lat, lon) => {
  const response = await axios.get(`${BASE_URL}/air_pollution`, {
    params: { lat, lon, appid: API_KEY },
  })
  return response.data
}

/** 응답을 앱에서 쓰는 형태로 변환 */
export const toAirItem = (data) => {
  const entry = data.list?.[0]
  if (!entry) return null

  return {
    level: entry.main.aqi,
    label: AQI_LABELS[entry.main.aqi] ?? '알 수 없음',
    pm10: Math.round(entry.components.pm10),
    pm25: Math.round(entry.components.pm2_5),
  }
}
