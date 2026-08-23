<script setup>
import { useUiStore } from '@/stores/uiStore'

const uiStore = useUiStore()
</script>

<template>
  <el-button size="small" :aria-label="uiStore.isDark ? '밝은 테마로' : '어두운 테마로'" @click="uiStore.toggleTheme()">
    {{ uiStore.themeIcon }}
  </el-button>
</template>
