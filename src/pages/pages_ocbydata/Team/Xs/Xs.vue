<template>
  <div>
    <HeroBlock />
    <MainTeam />
    <SubTeam />
    <Mission />
    <WorkWithUs />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import HeroBlock from "./sections/HeroBlock.vue";
import MainTeam from "./sections/MainTeam.vue";
import Mission from "./sections/Mission.vue";
import SubTeam from "./sections/SubTeam.vue";
import WorkWithUs from "./sections/WorkWithUs.vue";

export default Vue.extend({
  name: "Xs",
  components: {
    HeroBlock,
    MainTeam,
    Mission,
    SubTeam,
    WorkWithUs,
  },
});
</script>


<style>

</style>
