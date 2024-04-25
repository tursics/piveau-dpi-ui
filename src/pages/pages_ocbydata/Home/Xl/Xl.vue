<template>
  <div class="xl">
    <Frame />
    <MissionWhatWeDo />
    <MissionWhatWeDoWrapper />
    <ByData />
    <Team />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import MissionWhatWeDo from "./sections/MissionWhatWeDo.vue";
import MissionWhatWeDoWrapper from "./sections/MissionWhatWeDoWrapper.vue";
import ByData from "./sections/ByData.vue";
import Frame from "./sections/Frame.vue";
import Team from "./sections/Team.vue";

export default Vue.extend({
  name: "Xl",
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

 .xl {
  align-items: flex-start;
  background: linear-gradient(180deg, rgb(11, 26, 37) 0%, rgb(9, 49, 80) 71.31%, rgb(0, 63, 111) 100%);
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  flex-direction: column;
  position: relative;
}

.xl .frame-16 {
    flex: 0 0 auto;
  position: relative;
  width: 100%;
}

</style>
