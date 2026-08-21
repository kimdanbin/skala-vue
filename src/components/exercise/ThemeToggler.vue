<script setup>
import { useUiStore } from '@/stores/uiStore'

const uiStore = useUiStore()
</script>

<template>
  <button class="theme-btn" @click="uiStore.toggleTheme()">
    {{ uiStore.themeIcon }}
  </button>
</template>

<style scoped>
.theme-btn {
  padding: 4px 10px;
  border: 1px solid #aaa;
  border-radius: 5px;
  background-color: transparent;
  cursor: pointer;
}
</style>