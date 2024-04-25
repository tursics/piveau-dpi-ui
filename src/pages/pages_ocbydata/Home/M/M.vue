<template>
  <div class="m">
    <Hero />
    <WhatWeDo />
    <Stories />
    <ByData />
    <Team />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Hero from "./sections/Hero.vue";
import WhatWeDo from "./sections/WhatWeDo.vue";
import Stories from "./sections/Stories.vue";
import ByData from "./sections/ByData.vue";
import Team from "./sections/Team.vue";

export default Vue.extend({
  name: "M",
  components: {
    Hero,
    WhatWeDo,
    Stories,
    ByData,
    Team,
  },
});
</script>


<style scoped>


.m {
  align-items: flex-start;
  background: linear-gradient(180deg, rgb(11, 26, 37) 0%, rgb(9, 49, 80) 71.31%, rgb(0, 63, 111) 100%);
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  flex-direction: column;
  position: relative;
}

</style>
