<template>
  <div class="m">
    <HeroBlock />
    <MainTeam />
    <DataNutzenHeader />
    <Mission />
    <MissionWhatWeDoWrapper />
    <WorkWithUs />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import HeroBlock from "./sections/HeroBlock.vue";
import MainTeam from "./sections/MainTeam.vue";
import DataNutzenHeader from "./sections/DataNutzenHeader.vue";
import Mission from "./sections/Mission.vue";
import MissionWhatWeDoWrapper from "./sections/MissionWhatWeDoWrapper.vue";
import WorkWithUs from "./sections/WorkWithUs.vue";

export default Vue.extend({
  name: "M",
  components: {
    HeroBlock,
    MainTeam,
    DataNutzenHeader,
    Mission,
    MissionWhatWeDoWrapper,
    WorkWithUs,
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
