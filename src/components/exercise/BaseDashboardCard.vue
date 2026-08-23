<script setup>
defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <section class="panel">
    <header v-if="title" class="panel-head">
      <div>
        <h3 class="title">{{ title }}</h3>
        <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
      </div>
      <!-- 이름있는 슬롯: 헤더 우측 액션 영역 -->
      <div class="actions"><slot name="actions"></slot></div>
    </header>

    <!-- 기본 슬롯: 부모가 본문을 주입 -->
    <slot></slot>
  </section>
</template>

<style scoped>
.panel {
  padding: 24px 26px;
  margin-bottom: 20px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 18px;
}

.title { font-size: 18px; font-weight: 700; }
.subtitle { font-size: 13px; color: var(--text-muted); margin-top: 4px; }
.actions { display: flex; align-items: center; gap: 8px; }
</style>
