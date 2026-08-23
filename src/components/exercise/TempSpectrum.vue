<script setup>
import { computed } from 'vue'
import { OUTFIT_LEVELS, getOutfitLevel } from '@/utils/outfitRules'

const props = defineProps({
  cities: { type: Array, default: () => [] },
  activeId: { type: String, default: '' },
})

defineEmits(['select-city'])

/**
 * 축 범위를 데이터에 맞춰 정한다.
 * 고정 0~35°로 두면 한여름엔 도시가 전부 오른쪽 끝에 뭉친다.
 */
const axis = computed(() => {
  if (props.cities.length === 0) return { min: 0, max: 35 }

  const temps = props.cities.map((c) => c.feelsLike)
  const lo = Math.min(...temps)
  const hi = Math.max(...temps)
  const pad = Math.max(4, Math.round((hi - lo) * 0.5))

  // 5도 단위로 떨어지게 정리
  const min = Math.floor((lo - pad) / 5) * 5
  const max = Math.ceil((hi + pad) / 5) * 5
  return { min, max: max === min ? min + 10 : max }
})

const toPercent = (temp) => {
  const { min, max } = axis.value
  const clamped = Math.min(Math.max(temp, min), max)
  return ((clamped - min) / (max - min)) * 100
}

// 축 범위와 겹치는 단계만 잘라서 띠를 그린다
const segments = computed(() => {
  const { min, max } = axis.value

  return OUTFIT_LEVELS.map((lv) => {
    const from = Math.max(lv.min === -Infinity ? min : lv.min, min)
    const to = Math.min(lv.max === Infinity ? max : lv.max, max)
    return { tone: lv.tone, level: lv.level, from, to }
  })
    .filter((seg) => seg.to > seg.from)
    .map((seg) => ({
      ...seg,
      width: ((seg.to - seg.from) / (max - min)) * 100,
    }))
})

const ticks = computed(() => {
  const { min, max } = axis.value
  const step = (max - min) / 5
  return Array.from({ length: 6 }, (_, i) => Math.round(min + step * i))
})

// 라벨이 겹치지 않도록 가까운 도시는 아래 줄로 내린다
const markers = computed(() => {
  const sorted = [...props.cities].sort((a, b) => a.feelsLike - b.feelsLike)
  let lastPercent = -100
  let row = 0

  return sorted.map((city) => {
    const percent = toPercent(city.feelsLike)
    row = percent - lastPercent < 14 ? row + 1 : 0
    lastPercent = percent
    return { city, percent, row, tone: getOutfitLevel(city.feelsLike).tone }
  })
})

const areaHeight = computed(() => {
  const maxRow = markers.value.reduce((m, cur) => Math.max(m, cur.row), 0)
  return 36 + maxRow * 26
})
</script>

<template>
  <section class="spectrum">
    <div class="track">
      <span
        v-for="seg in segments"
        :key="seg.level"
        class="seg"
        :class="`tone-${seg.tone}`"
        :style="{ width: seg.width + '%' }"
      ></span>
    </div>

    <div class="tick-row">
      <span
        v-for="(t, i) in ticks"
        :key="t"
        class="tick"
        :style="{ left: (i / (ticks.length - 1)) * 100 + '%' }"
      >{{ t }}°</span>
    </div>

    <div class="marker-area" :style="{ height: areaHeight + 'px' }">
      <button
        v-for="m in markers"
        :key="m.city.id"
        type="button"
        class="marker"
        :class="[`tone-${m.tone}`, { active: m.city.id === activeId }]"
        :style="{ left: m.percent + '%', top: m.row * 26 + 'px' }"
        @click="$emit('select-city', m.city)"
      >
        <span class="pin"></span>
        <span class="label">{{ m.city.name }} {{ m.city.feelsLike }}°</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.spectrum { padding: 4px 0 0; }

.track {
  display: flex;
  height: 10px;
  border-radius: 999px;
  overflow: hidden;
}

.seg { background: var(--tone); opacity: 0.85; }

.tick-row { position: relative; height: 20px; margin-top: 8px; }

.tick {
  position: absolute;
  transform: translateX(-50%);
  font-size: 11px;
  color: var(--text-faint);
  white-space: nowrap;
}

.marker-area { position: relative; }

.marker {
  position: absolute;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  font-family: var(--font-app);
}

.pin {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--tone);
  box-shadow: 0 0 0 3px var(--surface);
  transition: transform 0.15s;
}

.marker:hover .pin,
.marker.active .pin { transform: scale(1.3); }

.label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: 999px;
  transition: background 0.15s, color 0.15s;
}

.marker:hover .label,
.marker.active .label {
  background: color-mix(in srgb, var(--tone) 15%, transparent);
  color: var(--tone);
}
</style>