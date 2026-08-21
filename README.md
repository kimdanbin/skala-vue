# skala-vue

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```


---
<br>
<br>
<br>

## Vue Syntax - Weather Mockup

### 커스터마이징 내역
- humidity 필드 추가, 70% 이상 시 v-if로 습도 경고 라벨 표시
- status 값에 따라 :class 객체 바인딩으로 카드 배경색 분기
- v-else-if로 날씨 아이콘 3종 분기 처리
- favorite 필드 추가, 삼항 연산자로 ⭐/☆ 토글 구현 (.stop으로 버블링 차단)



### Vue Components 커스터마이징
- StatusBar.vue 추가 분리 (props만 받는 표현형 컴포넌트)
- FavoriteToggler.vue 추가 분리 (props로 상태 수신, toggle-filter emit)
- 각 컴포넌트별 style scoped 분리 적용



### Pinia 커스터마이징
- uiStore.js 추가 (theme state, isDark/themeIcon getters, toggleTheme action)
- ThemeToggler.vue 추가하여 App.vue 내비게이션에 배치
- configStore(단위)와 uiStore(표시 설정)로 관심사 분리


### Axios 커스터마이징
- OpenWeatherMap API 연동 (현재 날씨 조회)
- API 키 환경변수 처리 (.env, .gitignore)
- Promise.all로 다중 도시 동시 조회
- 로딩/에러 상태 분기 처리
- OpenWeatherMap 아이콘 이미지 API 적용

### UI Library 커스터마이징
- Element Plus 도입 (main.js 전역 등록)
- 버튼을 el-button으로, 카드를 el-card로 교체
- 기존 emit/이벤트 로직은 그대로 유지