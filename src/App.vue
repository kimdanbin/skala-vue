<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useUiStore } from '@/stores/uiStore'

import UnitToggler from './components/exercise/UnitToggler.vue';
import ThemeToggler from './components/exercise/ThemeToggler.vue';

// import WeatherParent from './components/exercise/WeatherParent.vue';



// import WeatherComposition from './components/assignments/WeatherComposition.vue';
// import WeatherMockup from './components/assignments/WeatherMockup.vue';

const uiStore = useUiStore()

</script>

<template>
  <div :class="{ dark: uiStore.isDark }" style="padding: 20px">
    <header>
      <nav>
        <RouterLink to="/">🌤️ 대시보드</RouterLink>
        <RouterLink to="/about">ℹ️ 소개</RouterLink>
        <RouterLink to="/stats">📊 통계</RouterLink>

        <UnitToggler />
        <ThemeToggler />
      </nav>
    </header>


    <!-- <WeatherMockup /> -->
    <!-- <WeatherComposition /> -->
    <!-- <WeatherParent /> -->

    <main>
    <RouterView />
    </main>

  </div>
  
</template> 


<style scoped>
nav {
  display: flex;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #dee2e6;
  margin-bottom: 16px;
  justify-content: space-between;
}

nav a {
  text-decoration: none;
  color: #495057;
}

nav a.router-link-active {
  font-weight: bold;
  color: #1971c2;
}
</style>