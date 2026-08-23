<script setup>
import { computed } from 'vue'

const props = defineProps({
  air: { type: Object, default: null },
})

// 지수 1~5를 온도 스펙트럼 색으로 매핑 (좋음=청록, 최악=진홍)
const TONE_BY_LEVEL = ['', 'lv4', 'lv5', 'lv6', 'lv7', 'lv8']

const tone = computed(() => TONE_BY_LEVEL[props.air?.level] ?? 'lv4')
const needMask = computed(() => (props.air?.level ?? 0) >= 4)
</script>

<template>
  <div v-if="air" class="air" :class="`tone-${tone}`">
    <div class="headline">
      <span class="badge">{{ air.label }}</span>
      <span class="scale">대기질 지수 {{ air.level }} / 5</span>
    </div>

    <div class="gauge">
      <span
        v-for="n in 5"
        :key="n"
        class="step"
        :class="{ filled: n <= air.level }"
      ></span>
    </div>

    <dl class="values">
      <div>
        <dt>미세먼지 PM10</dt>
        <dd>{{ air.pm10 }} <small>㎍/㎥</small></dd>
      </div>
      <div>
        <dt>초미세먼지 PM2.5</dt>
        <dd>{{ air.pm25 }} <small>㎍/㎥</small></dd>
      </div>
    </dl>

    <p v-if="needMask" class="note">😷 외출할 때 마스크를 챙기세요.</p>
    <p v-else class="note muted">마스크 없이 다녀도 괜찮은 수준입니다.</p>
  </div>
</template>

<style scoped>
.air { display: flex; flex-direction: column; gap: 12px; }

.headline { display: flex; align-items: center; gap: 10px; }

.badge {
  font-size: 15px;
  font-weight: 700;
  color: var(--tone);
  padding: 3px 12px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tone) 12%, transparent);
}

.scale { font-size: 12px; color: var(--text-faint); }

.gauge { display: flex; gap: 4px; }

.step {
  flex: 1;
  height: 6px;
  border-radius: 999px;
  background: var(--surface-soft);
}

.step.filled { background: var(--tone); }

.values { display: flex; flex-wrap: wrap; gap: 28px; margin: 0; }

.values dt { font-size: 11px; color: var(--text-faint); margin-bottom: 3px; }
.values dd { font-size: 20px; font-weight: 700; margin: 0; }
.values small { font-size: 11px; font-weight: 400; color: var(--text-faint); }

.note { font-size: 13px; color: var(--tone); }
.note.muted { color: var(--text-muted); }
</style>
