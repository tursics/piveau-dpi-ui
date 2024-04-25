<template>
  <div class="mission">
    <div class="div-7">
      <div class="mission-text">
        <div class="unsere-mission">UNSERE MISSION</div>
        <p class="text-wrapper-18">Ein besseres Bayern durch Daten: Einfach, vertrauenswürdig, vernetzt</p>
      </div>
      <IllustrationData
          class="illustration-data-instance"
      />
    </div>

    <MissionWhatWeDoXs
        class="mission-what-we-do-instance"
    />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import IllustrationData from "../../components/IllustrationData.vue";
import MissionWhatWeDoXs from "../../components/MissionWhatWeDoXs.vue";

export default Vue.extend({
  name: "Mission",
  components: {
    IllustrationData,
    MissionWhatWeDoXs,
  },
});
</script>


<style scoped>
.mission {
  align-items: flex-start;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
  z-index: 2;
}

.mission .div-7 {
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  padding: 80px 32px 40px;
  position: relative;
  width: 100%;
}

.mission .mission-text {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.mission .unsere-mission {
  color: var(--neutral-10);
  font-family: var(--headlines-caption-font-family);
  font-size: var(--headlines-caption-font-size);
  font-style: var(--headlines-caption-font-style);
  font-weight: var(--headlines-caption-font-weight);
  letter-spacing: var(--headlines-caption-letter-spacing);
  line-height: var(--headlines-caption-line-height);
  position: relative;
}

.mission .text-wrapper-18 {
  color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-2-font-family);
  font-size: var(--mobile-headlines-headline-2-font-size);
  font-style: var(--mobile-headlines-headline-2-font-style);
  font-weight: var(--mobile-headlines-headline-2-font-weight);
  letter-spacing: var(--mobile-headlines-headline-2-letter-spacing);
  line-height: var(--mobile-headlines-headline-2-line-height);
  position: relative;
}

.mission .illustration-data-instance {
  left: unset !important;
  position: relative !important;
  top: unset !important;
}

.mission .mission-what-we-do-instance {
  align-self: stretch !important;
  flex: 0 0 auto !important;
  width: 100% !important;
}

</style>
