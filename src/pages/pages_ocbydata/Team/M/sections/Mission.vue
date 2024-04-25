<template>
  <div class="mission">
    <MeshCircle class="mesh-circle-instance" :meshCircle="'/static/img/mesh-circle-1.svg'" />
    <div class="frame-13">
      <div class="unsere-mission">UNSERE MISSION</div>
      <div class="frame-14">
        <div class="mission-text">
          <p class="text-wrapper-20">Ein besseres Bayern durch Daten: Einfach, vertrauenswürdig, vernetzt</p>
        </div>
        <IllustrationData class="illustration-data-instance" :illustrationData="'/static/img/illustrationdata-1.png'" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import MeshCircle from "../../components/MeshCircle.vue";
import IllustrationData from "../../components/IllustrationData.vue";

export default Vue.extend({
  name: "Mission",
  components: {
    MeshCircle,
    IllustrationData,
  },
});
</script>


<style scoped>
.mission {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 160px;
  padding: 160px 32px 80px;
  position: relative;
  width: 100%;
}

.mission .mesh-circle-instance {
  top: 178px !important;
  width: 768px !important;
}

.mission .frame-13 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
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
  text-align: center;
}

.mission .frame-14 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  position: relative;
  width: 100%;
}

.mission .mission-text {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  padding: 0px 120px;
  position: relative;
  width: 100%;
}

.mission .text-wrapper-20 {
    color: var(--blue-primaryblue-10);
  font-family: var(--headlines-headline-2-font-family);
  font-size: var(--headlines-headline-2-font-size);
  font-style: var(--headlines-headline-2-font-style);
  font-weight: var(--headlines-headline-2-font-weight);
  letter-spacing: var(--headlines-headline-2-letter-spacing);
  line-height: var(--headlines-headline-2-line-height);
    position: relative;
  text-align: center;
}

.mission .illustration-data-instance {
  height: 448px !important;
  left: unset !important;
  position: relative !important;
  top: unset !important;
  width: 592px !important;
}

</style>
