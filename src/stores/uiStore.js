import { ref, computed } from 'vue'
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

  return { theme, isDark, themeIcon, toggleTheme }
})