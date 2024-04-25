<template>
  <div class="l">
    <Frame />
    <MissionWhatWeDo />
    <MissionWhatWeDoWrapper />
    <ByData />
    <Team />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Frame from "./sections/Frame.vue";
import MissionWhatWeDo from "./sections/MissionWhatWeDo.vue";
import MissionWhatWeDoWrapper from "./sections/MissionWhatWeDoWrapper.vue";
import ByData from "./sections/ByData.vue";
import Team from "./sections/Team.vue";

export default Vue.extend({
  name: "L",
  components: {
    Frame,
    MissionWhatWeDo,
    MissionWhatWeDoWrapper,
    ByData,
    Team,
  },
});
</script>


<style scoped>


.l {
  align-items: flex-start;
  background: linear-gradient(180deg, rgb(11, 26, 37) 0%, rgb(9, 49, 80) 71.31%, rgb(0, 63, 111) 100%);
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  flex-direction: column;
  position: relative;
}

</style>
