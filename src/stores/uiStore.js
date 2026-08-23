import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  // state
  const theme = ref('light')

  // getters
  const isDark = computed(() => theme.value === 'dark')
  const themeIcon = computed(() => (theme.value === 'dark' ? '🌙' : '☀️'))

  // actions
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  // <html>에 dark 클래스를 붙여 CSS 토큰과 Element Plus 다크 테마를 동시에 전환
  watch(
    theme,
    (value) => {
      document.documentElement.classList.toggle('dark', value === 'dark')
    },
    { immediate: true },
  )

  return { theme, isDark, themeIcon, toggleTheme }
})
