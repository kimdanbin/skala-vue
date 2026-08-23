<script setup>
import { computed } from 'vue'

const props = defineProps({
  uv: { type: Object, default: null },
})

// 지수 11을 상한으로 보고 막대 길이를 계산
const percent = computed(() => {
  if (!props.uv) return 0
  return Math.min((props.uv.value / 11) * 100, 100)
})
</script>

<template>
  <div v-if="uv" class="uv" :class="`tone-${uv.tone}`">
    <div class="headline">
      <span class="value">{{ uv.value }}</span>
      <div class="labels">
        <span class="badge">{{ uv.label }}</span>
        <span class="caption">
          {{ uv.isCurrent ? '현재 자외선 지수' : '오늘 최대 자외선 지수' }}
        </span>
      </div>
    </div>

    <div class="track">
      <span class="fill" :style="{ width: percent + '%' }"></span>
    </div>

    <p class="advice">{{ uv.advice }}</p>

    <p v-if="uv.isCurrent && uv.dailyMax !== null" class="sub">
      오늘 최대 {{ uv.dailyMax }}
    </p>
  </div>
</template>

<style scoped>
.uv { display: flex; flex-direction: column; gap: 12px; }

.headline { display: flex; align-items: center; gap: 14px; }

.value {
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
  color: var(--tone);
  letter-spacing: -0.03em;
}

.labels { display: flex; flex-direction: column; gap: 3px; }

.badge {
  font-size: 14px;
  font-weight: 700;
  color: var(--tone);
  padding: 2px 11px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tone) 12%, transparent);
  align-self: flex-start;
}

.caption { font-size: 11px; color: var(--text-faint); }

.track {
  height: 6px;
  border-radius: 999px;
  background: var(--surface-soft);
  overflow: hidden;
}

.fill { display: block; height: 100%; border-radius: 999px; background: var(--tone); }

.advice { font-size: 13px; color: var(--text-muted); }

.sub { font-size: 11px; color: var(--text-faint); }
</style>
