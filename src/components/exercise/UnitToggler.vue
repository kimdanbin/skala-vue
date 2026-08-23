<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()

// el-radio-group은 v-model을 요구하므로 스토어에 읽고 쓰는 computed를 만든다.
// 값이 실제로 바뀔 때만 action을 호출해 불필요한 토글을 막는다.
const unitModel = computed({
  get: () => configStore.unit,
  set: (value) => {
    if (value !== configStore.unit) configStore.toggleUnit()
  },
})
</script>

<template>
  <el-radio-group v-model="unitModel" size="small" class="seg" aria-label="온도 단위 선택">
    <el-radio-button value="celsius">℃</el-radio-button>
    <el-radio-button value="fahrenheit">℉</el-radio-button>
  </el-radio-group>
</template>

<style scoped>
.seg {
  --el-border-radius-base: 999px;
}

.seg :deep(.el-radio-button__inner) {
  background: var(--surface);
  border-color: var(--border);
  color: var(--text-muted);
  font-family: var(--font-app);
  font-size: 13px;
  padding: 5px 13px;
  box-shadow: none;
}

.seg :deep(.el-radio-button__inner:hover) {
  color: var(--text);
}

.seg :deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
  background: var(--text);
  border-color: var(--text);
  color: var(--bg);
  box-shadow: none;
}
</style>