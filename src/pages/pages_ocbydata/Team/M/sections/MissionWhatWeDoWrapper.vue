<template>
  <MissionWhatWeDo
    class="mission-what-we-do-center"
    :div-class="['mission-what-we-do-instance', 'mission-what-we-do-instance', 'mission-what-we-do-instance', 'mission-what-we-do-center-instance']"
    :has-div="false"
    :has-frame="false"
    :has-icon-users="false"
    :has-img="false"
    :has-section-title="false"
    href="https://augsburg.bydata.de"
    icon-support="/static/img/icon-support-1.svg"
    text="Kompetenzen"
    text1="Wir stärken die Open Data Kompetenz in der Verwaltung."
    text2="Innovation"
    text3="Wir entwickeln innovate Lösungen für (Linked) Open Data in Bayern."
    text4="Mehrwert"
    text5="Wir scaffen gemeinsam mit Open Data Communities Mehrwert."
    :visible="false"
  />
</template>

<script lang="ts">
import Vue from "vue";
import MissionWhatWeDo from "../../components/MissionWhatWeDo.vue";

export default Vue.extend({
  name: "MissionWhatWeDoWrapper",
  components: {
    MissionWhatWeDo,
  },
});
</script>


<style scoped>
.mission-what-we-do-center {
  align-self: stretch !important;
  flex: 0 0 auto !important;
  width: 100% !important;
}

.mission-what-we-do-instance {
  font-family: var(--headlines-headline-4-font-family) !important;
  font-size: var(--headlines-headline-4-font-size) !important;
  font-style: var(--headlines-headline-4-font-style) !important;
  font-weight: var(--headlines-headline-4-font-weight) !important;
  letter-spacing: var(--headlines-headline-4-letter-spacing) !important;
  line-height: var(--headlines-headline-4-line-height) !important;
}

.mission-what-we-do-center-instance {
  font-family: var(--copy-copy-large-semibold-font-family) !important;
  font-size: var(--copy-copy-large-semibold-font-size) !important;
  font-style: var(--copy-copy-large-semibold-font-style) !important;
  font-weight: var(--copy-copy-large-semibold-font-weight) !important;
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing) !important;
  line-height: var(--copy-copy-large-semibold-line-height) !important;
}

</style>
