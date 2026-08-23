<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'
import { getOutfitLevel, getGearList } from '@/utils/outfitRules'
import { iconUrl } from '@/api/weatherApi'

const props = defineProps({
  cityItem: Object,
  airLevel: { type: Number, default: null },
  uvIndex: { type: Number, default: null },
  compact: { type: Boolean, default: false },
})

const configStore = useConfigStore()

const level = computed(() => getOutfitLevel(props.cityItem.feelsLike))
const gear = computed(() =>
  getGearList(props.cityItem, { airLevel: props.airLevel, uv: props.uvIndex }),
)
const feels = computed(() => configStore.convertTemp(props.cityItem.feelsLike))
const actual = computed(() => configStore.convertTemp(props.cityItem.temp))
</script>

<template>
  <section class="verdict" :class="[`tone-${level.tone}`, { compact }]">
    <div class="verdict-main">
      <p class="eyebrow">
        <span class="country">{{ cityItem.country }}</span>
        {{ cityItem.name }} · 지금 {{ cityItem.status }}
      </p>

      <h2 class="headline">{{ level.summary }}</h2>

      <div class="temp-line">
        <span class="feels">{{ feels }}<i>{{ configStore.unitSymbol }}</i></span>
        <span class="temp-meta">
          체감 · 기온은 {{ actual }}{{ configStore.unitSymbol }}
        </span>
        <img :src="iconUrl(cityItem.icon)" :alt="cityItem.status" class="icon" />
      </div>

      <div class="chip-row">
        <el-tag
          v-for="item in level.items"
          :key="item"
          class="item-chip"
          effect="plain"
          round
        >
          {{ item }}
        </el-tag>
      </div>

      <div v-if="gear.length" class="gear-row">
        <span class="gear-label">챙길 것</span>
        <span v-for="g in gear" :key="g.label" class="gear-chip">
          {{ g.icon }} {{ g.label }}
        </span>
      </div>
    </div>

    <div class="level-badge">
      <span class="level-num">{{ level.level }}</span>
      <span class="level-range">{{ level.range }}</span>
      <span class="level-title">{{ level.title }}</span>
    </div>
  </section>
</template>

<style scoped>
.verdict {
  display: flex;
  gap: 24px;
  align-items: stretch;
  padding: 28px 30px;
  border: 1px solid var(--border);
  border-left: 5px solid var(--tone);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.verdict-main { flex: 1; min-width: 0; }

.eyebrow { font-size: 13px; color: var(--text-muted); margin-bottom: 8px; }

.country {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--tone);
  margin-right: 5px;
}

.headline {
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-bottom: 14px;
}

.temp-line { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }

.feels { font-size: 30px; font-weight: 700; color: var(--tone); line-height: 1; }
.feels i { font-size: 16px; font-style: normal; margin-left: 1px; }

.temp-meta { font-size: 13px; color: var(--text-faint); }

.icon { width: 46px; height: 46px; margin-left: auto; }

.chip-row { display: flex; flex-wrap: wrap; gap: 7px; }

.item-chip {
  --el-tag-bg-color: color-mix(in srgb, var(--tone) 10%, transparent);
  --el-tag-border-color: color-mix(in srgb, var(--tone) 32%, transparent);
  --el-tag-text-color: var(--tone);
  font-family: var(--font-app);
}

.gear-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 14px; }

.gear-label {
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--text-faint);
}

.gear-chip {
  font-size: 13px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--surface-soft);
  color: var(--text-muted);
}

.level-badge {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  min-width: 96px;
  padding: 16px 12px;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--tone) 10%, transparent);
}

.level-num { font-size: 30px; font-weight: 700; color: var(--tone); line-height: 1; }
.level-range { font-size: 12px; color: var(--tone); }
.level-title { font-size: 12px; color: var(--text-muted); margin-top: 3px; }

.compact { padding: 20px 22px; }
.compact .headline { font-size: 24px; }
.compact .feels { font-size: 24px; }

@media (max-width: 720px) {
  .verdict { flex-direction: column; }
  .headline { font-size: 26px; }
  .level-badge { flex-direction: row; gap: 10px; }
}
</style>
