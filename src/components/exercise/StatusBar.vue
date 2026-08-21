<script setup>
defineProps({
  message: String
})
</script>

<template>
  <p class="status-bar">{{ message }}</p>
</template>

<style scoped>
.status-bar {
  padding: 10px 14px;
  background-color: #f1f3f5;
  border-radius: 6px;
  font-weight: bold;
}
</style>