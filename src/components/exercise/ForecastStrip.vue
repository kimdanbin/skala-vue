<script setup>
import { useConfigStore } from '@/stores/configStore'
import { getOutfitLevel } from '@/utils/outfitRules'
import { iconUrl } from '@/api/weatherApi'

defineProps({
  parts: { type: Array, default: () => [] },
})

const configStore = useConfigStore()
const levelOf = (feelsLike) => getOutfitLevel(feelsLike)
</script>

<template>
  <div class="strip">
    <article
      v-for="part in parts"
      :key="part.key"
      class="part"
      :class="`tone-${levelOf(part.feelsLike).tone}`"
    >
      <header class="part-head">
        <span class="label">{{ part.label }}</span>
        <span class="hour">{{ String(part.hour).padStart(2, '0') }}시</span>
      </header>

      <div class="row">
        <img :src="iconUrl(part.icon)" :alt="part.status" class="icon" />
        <span class="feels">
          {{ configStore.convertTemp(part.feelsLike) }}<i>{{ configStore.unitSymbol }}</i>
        </span>
      </div>

      <p class="advice">{{ levelOf(part.feelsLike).summary }}</p>

      <p class="meta">
        기온 {{ configStore.convertTemp(part.temp) }}{{ configStore.unitSymbol }}
        <span v-if="part.pop > 0"> · 강수 {{ part.pop }}%</span>
      </p>
    </article>
  </div>
</template>

<style scoped>
.strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.part {
  padding: 14px 16px;
  border: 1px solid var(--border);
  border-top: 3px solid var(--tone);
  border-radius: var(--radius-sm);
  background: var(--surface);
}

.part-head { display: flex; justify-content: space-between; align-items: baseline; }

.label { font-size: 14px; font-weight: 700; }
.hour { font-size: 11px; color: var(--text-faint); }

.row { display: flex; align-items: center; gap: 4px; margin: 4px 0 2px; }

.icon { width: 42px; height: 42px; margin-left: -6px; }

.feels { font-size: 26px; font-weight: 700; line-height: 1; }
.feels i { font-size: 13px; font-style: normal; color: var(--text-muted); }

.advice { font-size: 13px; font-weight: 600; color: var(--tone); margin-top: 6px; }

.meta { font-size: 11px; color: var(--text-faint); margin-top: 6px; }
</style>
