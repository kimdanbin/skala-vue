<script setup>
import { RouterLink } from 'vue-router'
import { OUTFIT_LEVELS } from '@/utils/outfitRules'

const stack = [
  { name: 'Vue 3', desc: 'Composition API, <script setup>' },
  { name: 'Vue Router', desc: '지연 로딩, 동적 경로, Catch-all' },
  { name: 'Pinia', desc: '단위 설정 · 테마 상태 관리' },
  { name: 'Axios', desc: 'OpenWeatherMap 3종 API 호출' },
  { name: 'Element Plus', desc: '카드 · 버튼 · 태그 · 슬라이더' },
  { name: 'Vite', desc: '개발 서버와 정적 빌드' },
]
</script>

<template>
  <div class="about">
    <header class="page-head">
      <p class="eyebrow">소개</p>
      <h1 class="page-title">기온 말고 체감온도</h1>
    </header>

    <section class="block">
      <h2>왜 체감온도인가</h2>
      <p>
        같은 29°라도 습도 84%인 날과 40%인 날은 전혀 다르게 느껴집니다.
        바람이 불면 더 춥고, 햇볕이 강하면 더 덥습니다.
        정작 옷을 고를 때 기준이 되는 건 온도계 숫자가 아니라 몸이 느끼는 온도입니다.
      </p>
      <p>
        WearCast는 OpenWeatherMap이 제공하는 체감온도(feels_like)를 기준으로
        {{ OUTFIT_LEVELS.length }}단계 옷차림을 판정합니다.
        상세 화면에서는 기온과 체감이 왜 벌어지는지 습도·바람으로 풀어서 보여줍니다.
      </p>
    </section>

    <section class="block">
      <h2>판정 기준</h2>
      <p>
        국내에서 널리 쓰이는 기온별 옷차림 8단계 구분을 따랐고,
        입력값만 기온에서 체감온도로 바꿨습니다.
        기준값은 <code>src/utils/outfitRules.js</code> 한 곳에 모여 있어
        홈 · 상세 · 기준표 세 화면이 같은 규칙을 공유합니다.
      </p>
    </section>

    <section class="block">
      <h2>사용한 기술</h2>
      <dl class="stack">
        <div v-for="item in stack" :key="item.name">
          <dt>{{ item.name }}</dt>
          <dd>{{ item.desc }}</dd>
        </div>
      </dl>
    </section>

    <section class="block">
      <h2>데이터 출처</h2>
      <p>
        현재 날씨 · 5일 예보 · 대기오염 정보는 모두 OpenWeatherMap API를 사용합니다.
        API 키는 환경 변수로 분리해 저장소에 포함하지 않았습니다.
      </p>
    </section>

    <RouterLink to="/" class="back">← 오늘 화면으로</RouterLink>
  </div>
</template>

<style scoped>
.page-head { margin: 8px 0 26px; }

.eyebrow { font-size: 12px; letter-spacing: 0.1em; color: var(--text-faint); }

.page-title {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.04em;
  margin-top: 4px;
}

.block {
  max-width: 660px;
  padding-bottom: 26px;
  margin-bottom: 26px;
  border-bottom: 1px solid var(--border);
}

.block h2 { font-size: 17px; font-weight: 700; margin-bottom: 10px; }

.block p {
  font-size: 15px;
  line-height: 1.9;
  color: var(--text-muted);
  margin-bottom: 10px;
}

code {
  font-size: 13px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--surface-soft);
  color: var(--text);
}

.stack { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin: 0; }

.stack dt { font-size: 14px; font-weight: 700; margin-bottom: 3px; }
.stack dd { font-size: 13px; color: var(--text-muted); margin: 0; }

.back { display: inline-block; font-size: 13px; color: var(--text-muted); }
.back:hover { color: var(--text); }

@media (max-width: 720px) {
  .page-title { font-size: 30px; }
}
</style>
