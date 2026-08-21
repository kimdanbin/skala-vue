<script setup>
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <button @click="configStore.toggleUnit()">
      {{ configStore.unitSymbol }}
    </button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: inline-block;
}

.unit-toggler button {
  padding: 4px 10px;
  border: 1px solid #aaa;
  border-radius: 5px;
  background-color: #fff;
  cursor: pointer;
}
</style>