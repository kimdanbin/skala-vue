<script setup>
import LifecycleChild from './components/practices/component/LifecycleChild.vue';
import LifecycleParent from './components/practices/component/LifecycleParent.vue';
import PropsEmitsParent from './components/practices/component/PropsEmitsParent.vue';
import SlotDefaultParent from './components/practices/component/SlotDefaultParent.vue';
import SlotNamedParent from './components/practices/component/SlotNamedParent.vue';
import SlotScopedParent from './components/practices/component/SlotScopedParent.vue';

// import EventModifier from './components/practices/basic/EventModifier.vue';
// import EventObject from './components/practices/basic/EventObject.vue';
// import FormElementsHandling from './components/practices/basic/FormElementsHandling.vue';
// import InlineHandler from './components/practices/basic/InlineHandler.vue';
// import MethodHandler from './components/practices/basic/MethodHandler.vue';
// import SampleEight from './components/practices/basic/SampleEight.vue';
// import SampleEighteen from './components/practices/basic/SampleEighteen.vue';
// import SampleEleven from './components/practices/basic/SampleEleven.vue';
// import SampleFive from './components/practices/basic/SampleFive.vue';
// import SampleFour from './components/practices/basic/SampleFour.vue';
// import SampleNine from './components/practices/basic/SampleNine.vue';
// import SampleOne from './components/practices/basic/SampleOne.vue';
// import SampleSeven from './components/practices/basic/SampleSeven.vue';
// import SampleSix from './components/practices/basic/SampleSix.vue';
// import SampleTen from './components/practices/basic/SampleTen.vue';
// import SampleThree from './components/practices/basic/SampleThree.vue';
// import SampleTwo from './components/practices/basic/SampleTwo.vue';
// import SampleVFor from './components/practices/basic/SampleVFor.vue';
// import VModelModifiers from './components/practices/basic/VModelModifiers.vue';
// import VOnEventHandler from './components/practices/basic/VOnEventHandler.vue';
// import VueStyle from './components/practices/basic/VueStyle.vue';

// import { RouterLink, RouterView } from 'vue-router'
// import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div style="padding: 20px">
    <h1>Hello Skala-Vue</h1>
    <!-- <br>
    <hr>
    <br>
    <SampleOne />
    <br>
    <hr>
    <br>
    <SampleTwo />
    <br>
    <hr>
    <br>
    <SampleThree />
    <br>
    <hr>
    <br>
    <SampleFour />
    <br>
    <hr>
    <br>
    <SampleFive />
    <br>
    <hr>
    <br>
    <SampleSix />
    <br>
    <hr>
    <br>
    <SampleSeven />
    <br>
    <hr>
    <br>
    <SampleEight />
    <br>
    <hr>
    <br>
    <SampleNine />
    <br>
    <hr>
    <br>
    <SampleTen />
    <br>
    <hr>
    <br>
    <SampleEleven />
    <br>
    <hr>
    <br>
    <SampleVFor />
    <br>
    <hr>
    <br>



    <br>
    <hr>
    <br>
    <VOnEventHandler />
    <br>
    <hr>
    <br>
    <EventObject />
    <br>
    <hr>
    <br>
    <EventModifier />
    <br>
    <hr>
    <br>
    <SampleEighteen />
    <br>
    <hr>
    <br>
    <FormElementsHandling />
    <br>
    <hr>
    <br>
    <VModelModifiers />
    <br>
    <hr>
    <br>
    <VueStyle />
    <br>
    <hr>
    <br> -->

    <LifecycleParent />

    <br>

    <LifecycleChild />

    <br>
    <br>
    <hr>
    <br>
    <PropsEmitsParent />
    <br>


    <br>
    <br>
    <hr>
    <br>
    <SlotDefaultParent />
    <br>

    <br>
    <br>
    <hr>
    <br>
    <SlotNamedParent />
    <br>

    <br>
    <br>
    <hr>
    <br>
    <SlotScopedParent />
    <br>








  </div>




  <!-- <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView /> -->
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
