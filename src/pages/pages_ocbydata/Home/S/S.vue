<template>
  <div class="s">
    <HeroBlock />
    <WhatWeDo />
    <Stories />
    <ByData />
    <Team />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import HeroBlock from "@/pages/pages_ocbydata/Home/S/sections/HeroBlock.vue";
import WhatWeDo from "@/pages/pages_ocbydata/Home/S/sections/WhatWeDo.vue";
import Stories from "@/pages/pages_ocbydata/Home/S/sections/Stories.vue";
import ByData from "@/pages/pages_ocbydata/Home/S/sections/ByData.vue";
import Team from "@/pages/pages_ocbydata/Home/S/sections/Team.vue";

export default Vue.extend({
  name: "S",
  components: {
    HeroBlock,
    WhatWeDo,
    Stories,
    ByData,
    Team,
  },
});
</script>


<style scoped>


 .s {
  align-items: flex-start;
  background: linear-gradient(180deg, rgb(11, 26, 37) 0%, rgb(9, 49, 80) 71.31%, rgb(0, 63, 111) 100%);
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

</style>
