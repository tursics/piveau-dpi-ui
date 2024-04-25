<template>
  <div class="frame">
    <div class="mission">
      <div class="mission-text">
        <div class="unsere-mission">UNSERE MISSION</div>
        <p class="text-wrapper-19">Ein besseres Bayern durch Daten: Einfach, vertrauenswürdig, vernetzt</p>
      </div>
      <IllustrationData
        class="illustration-data-instance"
        :illustrationData="'/static/img/illustrationdata-1.svg'"
      />
    </div>
    <MissionWhatWeDo
      class="mission-what-we-do-instance"
      :hasIconConsulting="false"
      :hasIconUsers="false"
      :hasSectionTitle="false"
      href="https://augsburg.bydata.de"
      href1="https://open.bydata.de/info"
      href2="https://open.bydata.de/info"
      :iconSupport="'/static/img/icon-support-1.svg'"
      text="Kompetenzen"
      text1="Wir stärken die Open Data Kompetenz in der Verwaltung."
      text2="Innovation"
      text3="Wir entwickeln innovate Lösungen für (Linked) Open Data in Bayern."
      text4="Mehrwert"
      text5="Wir scaffen gemeinsam mit Open Data Communities Mehrwert."
      :visible="false"
      :visible1="false"
      :visible2="false"
    />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import IllustrationData from "../../components/IllustrationData.vue";
import MissionWhatWeDo from "../../components/MissionWhatWeDo.vue";

export default Vue.extend({
  name: "Frame",
  components: {
    IllustrationData,
    MissionWhatWeDo,
  },
});
</script>


<style scoped>
.frame {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.frame .mission {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  padding: 80px 32px 40px;
  position: relative;
  width: 100%;
}

.frame .mission-text {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.frame .unsere-mission {
    color: var(--neutral-10);
  font-family: var(--headlines-caption-font-family);
  font-size: var(--headlines-caption-font-size);
  font-style: var(--headlines-caption-font-style);
  font-weight: var(--headlines-caption-font-weight);
  letter-spacing: var(--headlines-caption-letter-spacing);
  line-height: var(--headlines-caption-line-height);
    position: relative;
}

.frame .text-wrapper-19 {
    color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-2-font-family);
  font-size: var(--mobile-headlines-headline-2-font-size);
  font-style: var(--mobile-headlines-headline-2-font-style);
  font-weight: var(--mobile-headlines-headline-2-font-weight);
  letter-spacing: var(--mobile-headlines-headline-2-letter-spacing);
  line-height: var(--mobile-headlines-headline-2-line-height);
  position: relative;
}

.frame .illustration-data-instance {
  height: 388px !important;
  left: unset !important;
  position: relative !important;
  top: unset !important;
  width: 512px !important;
}

.frame .mission-what-we-do-instance {
  align-self: stretch !important;
  flex: 0 0 auto !important;
  width: 100% !important;
}

</style>
