# WearCast — 체감온도로 고르는 오늘의 옷

기온이 아니라 **체감온도**를 기준으로 오늘 무엇을 입을지 알려주는 날씨 대시보드입니다.
SKALA Full-stack Engineering / Frontend framework (Vue.js) 과제로 제작했습니다.

🔗 **배포 주소** : https://kimdanbin.github.io/skala-vue/

---

## 왜 체감온도인가

같은 29°라도 습도 84%인 날과 40%인 날은 전혀 다르게 느껴집니다.
옷을 고를 때 실제 기준이 되는 것은 온도계 숫자가 아니라 몸이 느끼는 온도입니다.

WearCast는 OpenWeatherMap의 `feels_like` 값을 8단계 옷차림 기준에 대입해
"지금 이 도시에서 무엇을 입어야 하는가"를 문장으로 알려줍니다.

---

## 주요 기능

| 화면 | 경로 | 내용 |
|---|---|---|
| 오늘 | `/` | 대표 도시 옷차림 판정, 체감온도 스펙트럼, 도시 카드 |
| 도시 상세 | `/weather/:cityId` | 기온·체감 차이 분석, 시간대별 옷차림, 대기질 |
| 기준표 | `/guide` | 체감온도 8단계 표, 온도 슬라이더, 내 도시 요약 |
| 소개 | `/about` | 판정 기준과 기술 스택 |
| 404 | `*` | Catch-all 처리 |

- **체감온도 스펙트럼** — 축 범위가 데이터에 맞춰 자동 조정되어 계절과 무관하게 도시 간 차이가 드러납니다.
- **판정 근거 제시** — 기온과 체감이 벌어지는 이유를 습도·바람으로 설명합니다.
- **시간대별 옷차림** — 3시간 간격 예보를 아침·낮·저녁·밤으로 묶어 대표값을 뽑습니다.
- **대기질 · 자외선 연동** — 대기질이 나쁨 이상이면 마스크, 자외선 지수가 3 이상이면 선크림이 '챙길 것'에 자동 추가됩니다.
- **℃ / ℉ 전환, 다크 모드** — Pinia 스토어로 전 화면이 상태를 공유합니다.

---

## 기술 스택

Vue 3 (Composition API, `<script setup>`) · Vue Router · Pinia · Axios · Element Plus · Vite

**외부 API**

| 제공처 | 엔드포인트 | 용도 |
|---|---|---|
| OpenWeatherMap | `/weather` | 현재 날씨 |
| OpenWeatherMap | `/forecast` | 5일 3시간 예보 |
| OpenWeatherMap | `/air_pollution` | 대기오염 |
| Open-Meteo | `/v1/forecast` | 자외선 지수 (API 키 불필요) |

---

## 실행 방법

```bash
npm install

# .env 파일 생성 후 API 키 입력
cp .env.example .env

npm run dev
```

`.env` 에 OpenWeatherMap API 키를 넣습니다.

```
VITE_WEATHER_API_KEY=발급받은_키
```

API 키는 `.gitignore` 로 저장소에서 제외되어 있습니다.

---

## 폴더 구조

```
src/
├── main.js                    # Pinia · Router · Element Plus 전역 등록
├── App.vue                    # 내비게이션 바 + <RouterView />
├── router/
│   └── index.js               # 라우트 정의, 지연 로딩, Catch-all
├── api/
│   ├── weatherApi.js          # 현재 날씨 / 예보 호출 및 응답 변환
│   ├── airApi.js              # 대기오염 호출 및 응답 변환
│   └── uvApi.js               # 자외선 지수 호출 및 응답 변환 (Open-Meteo)
├── utils/
│   └── outfitRules.js         # 체감온도 8단계 판정 규칙 (순수 함수)
├── stores/
│   ├── configStore.js         # 온도 단위 (℃ / ℉)
│   └── uiStore.js             # 라이트 / 다크 테마
├── components/exercise/
│   ├── BaseDashboardCard.vue  # slot 기반 공통 패널
│   ├── SearchBar.vue          # 검색 입력 (props / emits)
│   ├── WeatherCard.vue        # 도시 카드 (props / emits)
│   ├── OutfitVerdict.vue      # 옷차림 판정 (홈·상세 공용)
│   ├── TempSpectrum.vue       # 체감온도 축
│   ├── ForecastStrip.vue      # 시간대별 옷차림
│   ├── AirQualityPanel.vue    # 대기질
│   ├── UvIndexPanel.vue       # 자외선 지수
│   ├── StatusBar.vue          # 선택 상태 표시
│   ├── FavoriteToggler.vue    # 즐겨찾기 필터
│   ├── UnitToggler.vue        # 단위 전환
│   └── ThemeToggler.vue       # 테마 전환
└── views/
    ├── WeatherHomeView.vue
    ├── WeatherDetailView.vue
    ├── WeatherGuideView.vue
    ├── WeatherAboutView.vue
    └── NotFoundView.vue
```

---

## 과제 요구사항 대응

### Vue Syntax (p.116)

| 요구사항 | 구현 위치 |
|---|---|
| `v-for` 반복 출력, `:key` 에 id 바인딩 | `WeatherHomeView.vue` — `<WeatherCard v-for :key="city.id">` |
| `v-if` / `v-else` 조건부 렌더링 | `WeatherCard.vue`, `TempSpectrum.vue` |
| `:value` + `@input` (v-model 미사용) | `SearchBar.vue` — 한글 IME 조합 중 실시간 반영을 위해 분해 사용 |
| 이벤트 수식어 `.stop` 으로 버블링 차단 | `WeatherCard.vue` — 카드 클릭과 버튼 클릭 분리 |
| 본인 데이터 추가 | 체감온도·국가코드·현지시각·구름량 필드 확장 |

### Composition API (p.145)

| 요구사항 | 구현 위치 |
|---|---|
| `ref` 반응형 상태 | `WeatherHomeView.vue` — `weatherList`, `searchQuery`, `showOnlyFavorites` 등 |
| `computed` 필터링 | `filteredWeatherList`, `visibleWeatherList`, `focusedCity` |
| `watch` / `watchEffect` | 선택 상태·검색어·즐겨찾기 필터 감시 |
| 검색 결과 없음 처리 | `el-empty` 로 분기 |
| 본인 추가 (상태·computed·watcher) | 즐겨찾기 필터, 기준 도시 포커스 |

### Vue Components (p.178)

| 요구사항 | 구현 위치 |
|---|---|
| `WeatherParent.vue` (반응형 데이터 유지) | `components/exercise/WeatherParent.vue` (원본 보존) |
| `BaseDashboardCard.vue` + `<slot>` | 기본 슬롯 + `actions` 이름있는 슬롯 |
| `SearchBar.vue` props / `update-query` emit | `SearchBar.vue` |
| `WeatherCard.vue` props / `select-card`·`click-detail` emit | `WeatherCard.vue` (+ `toggle-favorite` 추가) |
| `<style scoped>` 분리 | 전 컴포넌트 적용 |
| 추가 컴포넌트 | `OutfitVerdict`, `TempSpectrum`, `ForecastStrip`, `AirQualityPanel`, `StatusBar`, `FavoriteToggler`, `ThemeToggler` |

### Vue Router (p.196)

| 요구사항 | 구현 위치 |
|---|---|
| 지연 로딩 | `router/index.js` — 전 라우트 `() => import(...)` |
| Catch-all Route | `/:pathMatch(.*)*` → `NotFoundView.vue` (배열 최하단) |
| `RouterLink` / `RouterView` | `App.vue` |
| Programmatic Navigation | `WeatherHomeView.vue` — `router.push('/weather/' + id)` |
| 동적 경로 매칭 (`cityId`) | `WeatherDetailView.vue` — `route.params.cityId` |
| 본인 추가 view | `/guide` → `WeatherGuideView.vue` |

### Pinia (p.212)

| 요구사항 | 구현 위치 |
|---|---|
| `configStore.js` (state / getters / actions) | `unit` / `unitSymbol`·`isFahrenheit` / `toggleUnit`·`convertTemp` |
| `UnitToggler.vue` 내비게이션 바 배치 | `App.vue` |
| 메인·상세에 단위 적용 | 홈·상세·기준표 전 화면 |
| 본인 추가 Store | `uiStore.js` — 다크 모드 (`theme` / `isDark`·`themeIcon` / `toggleTheme`) |

### Axios (p.230)

| 요구사항 | 구현 위치 |
|---|---|
| 실제 날씨 데이터 적용 | `api/weatherApi.js` — `Promise.all` 로 다중 도시 동시 조회 |
| OpenWeatherMap API 추가 | `/forecast` (예보), `/air_pollution` (대기질) |
| 기타 외부 API 추가 | Open-Meteo 자외선 지수 (`api/uvApi.js`) |
| 로딩 / 에러 처리 | `el-skeleton`, `el-alert`, `try / catch / finally` |

자외선 지수를 받으면 실측값(3 이상 선크림 / 6 이상 선글라스 / 8 이상 모자)으로 판단하고,
받지 못하면 날씨·기온 기반 추정으로 되돌아갑니다. 외부 API가 실패해도 앱은 계속 동작합니다.

### UI Library (p.249)

Element Plus 적용 — `el-card` `el-button` `el-tag` `el-slider` `el-skeleton` `el-alert` `el-empty` `el-radio-group`

온도 단위와 화면 테마는 `el-radio-button` 세그먼트 컨트롤로 만들어 현재 선택 상태가 드러나게 했습니다.
스토어 값을 `v-model` 에 연결하기 위해 `get` / `set` 을 가진 쓰기 가능한 `computed` 를 사용했습니다.

> `SearchBar` 만 네이티브 `input` 을 사용합니다. `el-input` 은 내부적으로 IME 조합이 끝난 뒤 값을 갱신해
> 한글 입력이 한 글자씩 밀리기 때문입니다 (p.116 요구사항 3).

### Build & Deployment (p.274)

| 요구사항 | 처리 |
|---|---|
| ESLint 에러 제거 | `npm run lint` — 0 errors |
| API 키 환경 변수 분리 | `.env` + `.gitignore`, GitHub Actions Secrets |
| 빌드 | `npm run build` |
| 호스팅 | GitHub Pages (GitHub Actions 자동 배포) |

SPA 특성상 하위 경로 직접 접근 시 404가 발생하므로,
`public/404.html` 에서 원 주소를 보관한 뒤 `main.js` 에서 복원하는 방식으로 처리했습니다.

---

## 데이터 출처

- [OpenWeatherMap](https://openweathermap.org/) — 현재 날씨, 5일 예보, 대기오염 정보
- [Open-Meteo](https://open-meteo.com/) — 자외선 지수