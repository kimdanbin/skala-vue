<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
<template>
<button @click="count++">클릭 수: {{ count }}</button>
</template>