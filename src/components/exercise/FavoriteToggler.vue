<script setup>
defineProps({
  isActive: Boolean,
})

defineEmits(['toggle-filter'])
</script>

<template>
  <el-button :class="{ on: isActive }" @click="$emit('toggle-filter')">
    {{ isActive ? '★ 즐겨찾기만' : '☆ 전체' }}
  </el-button>
</template>

<style scoped>
.on { color: var(--lv6); border-color: var(--lv6); }
</style>
