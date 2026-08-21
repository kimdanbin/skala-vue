<script setup>
defineProps({
  isActive: Boolean
})

defineEmits(['toggle-filter'])
</script>

<template>
  <button class="toggle-btn" @click="$emit('toggle-filter')">
    {{ isActive ? '⭐ 즐겨찾기만 보는 중' : '전체 보는 중' }}
  </button>
</template>

<style scoped>
.toggle-btn {
  padding: 6px 12px;
  border: 1px solid #aaa;
  border-radius: 5px;
  background-color: #fff;
  cursor: pointer;
}
</style>