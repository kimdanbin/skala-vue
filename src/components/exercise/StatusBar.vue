<script setup>
defineProps({
  message: String,
})
</script>

<template>
  <p class="status">{{ message }}</p>
</template>

<style scoped>
.status {
  padding: 9px 14px;
  margin-bottom: 18px;
  border-left: 2px solid var(--border-strong);
  font-size: 13px;
  color: var(--text-muted);
}
</style>
