<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <el-button size="small" @click="configStore.toggleUnit()">
    {{ configStore.unitSymbol }}
  </el-button>
</template>
