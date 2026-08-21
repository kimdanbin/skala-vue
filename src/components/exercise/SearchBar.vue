<script setup>
defineProps({
  query: String
})

defineEmits(['update-query'])
</script>

<template>
  <div>
    <input
      type="text"
      :value="query"
      @input="$emit('update-query', $event.target.value)"
      placeholder="도시 이름 입력"
    />
    <p>입력한 도시명: <strong>{{ query }}</strong></p>
  </div>
</template>

<style scoped>
input {
  padding: 6px 10px;
}
</style>