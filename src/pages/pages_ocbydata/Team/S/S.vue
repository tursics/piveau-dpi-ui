<template>
  <div class="s">
    <HeroBlock />
    <MainTeam />
    <DataNutzenHeader />
    <Frame />
    <WorkWithUs />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import HeroBlock from "./sections/HeroBlock.vue";
import MainTeam from "./sections/MainTeam.vue";
import DataNutzenHeader from "./sections/DataNutzenHeader.vue";
import Frame from "./sections/Frame.vue";
import WorkWithUs from "./sections/WorkWithUs.vue";

export default Vue.extend({
  name: "S",
  components: {
    HeroBlock,
    MainTeam,
    DataNutzenHeader,
    Frame,
    WorkWithUs,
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
  position: relative;
}

</style>
