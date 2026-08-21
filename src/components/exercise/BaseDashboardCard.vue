<script setup>
defineProps({
  title: String
})
</script>

<template>
  <section class="dashboard-card">
    <h3 v-if="title">{{ title }}</h3>
    <slot></slot>
  </section>
</template>

<style scoped>
.dashboard-card {
  border: 1px solid #dee2e6;
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 16px;
  background-color: #fff;
}
</style>