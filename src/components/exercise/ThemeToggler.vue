<script setup>
import { computed } from 'vue'
import { useUiStore } from '@/stores/uiStore'

const uiStore = useUiStore()

const themeModel = computed({
  get: () => uiStore.theme,
  set: (value) => {
    if (value !== uiStore.theme) uiStore.toggleTheme()
  },
})
</script>

<template>
  <el-radio-group v-model="themeModel" size="small" class="seg" aria-label="화면 테마 선택">
    <el-radio-button value="light">☀️</el-radio-button>
    <el-radio-button value="dark">🌙</el-radio-button>
  </el-radio-group>
</template>

<style scoped>
.seg {
  --el-border-radius-base: 999px;
}

.seg :deep(.el-radio-button__inner) {
  background: var(--surface);
  border-color: var(--border);
  font-family: var(--font-app);
  font-size: 12px;
  padding: 5px 11px;
  box-shadow: none;
  filter: grayscale(0.7);
  opacity: 0.55;
}

.seg :deep(.el-radio-button__inner:hover) {
  opacity: 0.85;
}

.seg :deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
  background: var(--surface-soft);
  border-color: var(--text-muted);
  box-shadow: none;
  filter: none;
  opacity: 1;
}
</style>