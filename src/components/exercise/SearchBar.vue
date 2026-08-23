<script setup>
defineProps({
  query: String,
})

defineEmits(['update-query'])
</script>

<template>
  <div class="search-bar">
    <span class="icon" aria-hidden="true">🔍</span>
    <!--
      Element Plus의 el-input 대신 네이티브 input을 쓴다.
      v-model / el-input은 한글 IME 조합이 끝나야 값이 반영되어
      "서" 를 치는 도중 검색이 한 글자씩 밀린다.
      :value + @input 으로 직접 묶으면 조합 중에도 실시간 반영된다.
    -->
    <input
      type="text"
      class="field"
      :value="query"
      placeholder="도시 이름으로 검색"
      @input="$emit('update-query', $event.target.value)"
    />
    <span v-if="query" class="hint">"{{ query }}"</span>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-soft);
  transition: border-color 0.18s;
}

.search-bar:focus-within { border-color: var(--text-muted); }

.icon { font-size: 13px; }

.field {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text);
  font-size: 15px;
  font-family: var(--font-app);
}

.hint { font-size: 12px; color: var(--text-faint); white-space: nowrap; }
</style>
