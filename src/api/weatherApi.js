import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// 도시 이름으로 현재 날씨 조회
export const fetchWeatherByCity = async (cityName) => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: cityName,
      appid: API_KEY,
      units: 'metric',
      lang: 'kr',
    },
  })
  return response.data
}

// 도시 ID로 현재 날씨 조회
export const fetchWeatherById = async (cityId) => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      id: cityId,
      appid: API_KEY,
      units: 'metric',
      lang: 'kr',
    },
  })
  return response.data
}

// API 응답을 앱에서 쓰는 형태로 변환
export const toCityItem = (data) => {
  return {
    id: String(data.id),
    name: data.name,
    temp: Math.round(data.main.temp),
    status: data.weather[0].description,
    humidity: data.main.humidity,
    wind: data.wind.speed,
    pressure: data.main.pressure,
    icon: data.weather[0].icon,
    favorite: false,
  }
}