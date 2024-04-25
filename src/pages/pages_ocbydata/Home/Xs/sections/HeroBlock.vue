<template>
  <div class="hero-block">
    <div class="overlap-group-wrapper">
      <div class="overlap-group">
        <img class="vector-2" alt="Vector" src="/static/img/vector-84.svg" />
        <img class="vector-3" alt="Vector" src="/static/img/vector-88.svg" />
        <img class="vector-4" alt="Vector" src="/static/img/vector-87.svg" />
        <img class="vector-5" alt="Vector" src="/static/img/vector-85.svg" />
        <img class="vector-6" alt="Vector" src="/static/img/vector-86.svg" />
      </div>
    </div>
    <div class="titles-and-links">
      <div class="text-wrapper-10">Wir enablen Bayern</div>
      <p class="p">Offene Daten zu teilen und zu nutzen</p>
      <div class="div-3">
        <div class="open-bydata">-&gt; open.bydata</div>
        <div class="text-wrapper-11">-&gt; Beratung</div>
        <div class="text-wrapper-11">-&gt; Showcase</div>
      </div>
    </div>
    <div class="div-3">
      <div class="frame-2">
        <img class="image" alt="Image" src="/static/img/image.svg" />
        <div class="fragen-oder-ideen-wrapper">
          <p class="fragen-oder-ideen">
            Fragen oder Ideen? <br />
            Ich freue mich auf ein Gespräch!
          </p>
        </div>
      </div>
      <Bianca bianca="/static/img/bianca-1.svg" class="design-component-instance-node-2" />
    </div>
    <ButtonOnlight
      buttonText="Eine Nachricht schreiben"
      class="design-component-instance-node-2"
      divClassName="button-onlight-default"
      size="large"
      state="default"
      type="secondary"
    />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Bianca from "@/pages/pages_ocbydata/Home/components/Bianca.vue";
import ButtonOnlight from "@/pages/pages_ocbydata/Home/components/ButtonOnlight.vue";
export default Vue.extend({
  name: "HeroBlock",
  components: {
    Bianca,
    ButtonOnlight,
  },
});
</script>


<style scoped>


 .hero-block {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  max-width: 1040px;
  padding: 160px 32px;
  position: relative;
  width: 100%;
}

.hero-block .overlap-group-wrapper {
  height: 948px;
  left: -172px;
  opacity: 0.5;
  position: absolute;
  top: 46px;
  width: 711px;
}

.hero-block .overlap-group {
  background-image: url(../../../../static/static/img/iso-grid-masked.svg);
  background-size: 100% 100%;
  height: 948px;
  left: 172px;
  position: relative;
  width: 360px;
}

.hero-block .vector-2 {
  height: 32px;
  left: 0;
  position: absolute;
  top: 580px;
  width: 52px;
}

.hero-block .vector-3 {
  height: 32px;
  left: 248px;
  position: absolute;
  top: 532px;
  width: 56px;
}

.hero-block .vector-4 {
  height: 32px;
  left: 192px;
  position: absolute;
  top: 468px;
  width: 28px;
}

.hero-block .vector-5 {
  height: 48px;
  left: 136px;
  position: absolute;
  top: 308px;
  width: 28px;
}

.hero-block .vector-6 {
  height: 32px;
  left: 248px;
  position: absolute;
  top: 676px;
  width: 28px;
}

.hero-block .titles-and-links {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.hero-block .text-wrapper-10 {
    color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-1-font-family);
  font-size: var(--mobile-headlines-headline-1-font-size);
  font-style: var(--mobile-headlines-headline-1-font-style);
  font-weight: var(--mobile-headlines-headline-1-font-weight);
  letter-spacing: var(--mobile-headlines-headline-1-letter-spacing);
  line-height: var(--mobile-headlines-headline-1-line-height);
    position: relative;
}

.hero-block .p {
    color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-4-font-family);
  font-size: var(--mobile-headlines-headline-4-font-size);
  font-style: var(--mobile-headlines-headline-4-font-style);
  font-weight: var(--mobile-headlines-headline-4-font-weight);
  letter-spacing: var(--mobile-headlines-headline-4-letter-spacing);
  line-height: var(--mobile-headlines-headline-4-line-height);
  position: relative;
}

.hero-block .div-3 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  position: relative;
  width: 100%;
}

.hero-block .open-bydata {
  color: var(--blue-primaryblue-60-primary);
  font-family: "Inter Variable", Helvetica;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 24px;
    position: relative;
  white-space: nowrap;
  width: fit-content;
}

.hero-block .text-wrapper-11 {
  color: var(--blue-primaryblue-60-primary);
  font-family: "Inter Variable", Helvetica;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 24px;
  position: relative;
  white-space: nowrap;
  width: fit-content;
}

.hero-block .frame-2 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 8px;
  position: relative;
  width: 100%;
}

.hero-block .image {
  height: 23.11px;
  position: relative;
  width: 29.23px;
}

.hero-block .fragen-oder-ideen-wrapper {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.hero-block .fragen-oder-ideen {
    color: var(--neutral-10);
  font-family: "Inter Variable", Helvetica;
  font-size: 16px;
  font-style: italic;
  font-weight: 300;
  letter-spacing: 0;
  line-height: 24px;
    position: relative;
}

.hero-block .design-component-instance-node-2 {
  flex: 0 0 auto !important;
}

.hero-block .button-onlight-default {
  font-family: "Inter Variable", Helvetica !important;
  font-size: 16px !important;
  font-style: unset !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
  line-height: 26px !important;
}

</style>
