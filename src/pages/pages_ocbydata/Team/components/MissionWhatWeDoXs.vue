<template>
  <div class="mission-what-we-do">
    <div class="frame-2">
      <div class="frame-3">
        <img class="img-4" alt="Icon open source" src="/static/img/icon-opensource.svg" />

        <div class="frame-4">
          <div class="div-wrapper">
            <div class="text-wrapper-8">Kompetenzen</div>
          </div>
          <div class="div-wrapper">
            <p class="eine-eigene-open">Wir stärken die Open Data Kompetenz in der Verwaltung.</p>
          </div>
          <div class="frame-5">
            <TextLink
              divClassName="text-link-instance"
              href="//augsburg.bydata.de"
              state="default"
              text="augsburg.bydata.de"
            />
          </div>
        </div>
      </div>
      <div class="frame-3">
        <img class="img-4" alt="Icon consulting" src="/static/img/icon-automation.svg" />

        <div class="frame-4">
          <div class="text-wrapper-8">Innovation</div>
          <p class="p">Wir entwickeln innovate Lösungen für (Linked) Open Data in Bayern.</p>
          <div class="frame-5">
            <TextLink divClassName="text-link-instance" href="//open.bydata.de/info" state="default" text="open.bydata.de/info" />
          </div>
        </div>
      </div>
      <div class="frame-3">
        <img class="img-4" alt="Icon support" src="/static/img/icon-support-1.svg" />
        <div class="frame-4">
          <div class="text-wrapper-8">Mehrwert</div>
          <p class="p">Wir schaffen gemeinsam mit Open Data Communities Mehrwert.</p>
          <div class="frame-5">
            <TextLink divClassName="text-link-instance" href="//open.bydata.de/info" state="default" text="open.bydata.de/info" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import TextLink from "@/pages/pages_ocbydata/Team/components/TextLink.vue";

export default Vue.extend({
  name: "MissionWhatWeDoXs",
  components: {
    TextLink,
  },
});
</script>


<style scoped>
.mission-what-we-do {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 80px 32px;
  position: relative;
  width: 360px;
}

.mission-what-we-do .div-wrapper {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.mission-what-we-do .was-wir-tun {
    color: var(--neutral-10);
  font-family: var(--headlines-caption-font-family);
  font-size: var(--headlines-caption-font-size);
  font-style: var(--headlines-caption-font-style);
  font-weight: var(--headlines-caption-font-weight);
  letter-spacing: var(--headlines-caption-letter-spacing);
  line-height: var(--headlines-caption-line-height);
    position: relative;
}

.mission-what-we-do .frame-2 {
  align-items: flex-start;
    display: flex;
  flex-direction: column;
  gap: 80px;
  position: relative;
  width: 100%;
}

.mission-what-we-do .frame-3 {
  align-items: flex-start;
    display: flex;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.mission-what-we-do .img-4 {
  height: 64px;
  position: relative;
  width: 64px;
}

.mission-what-we-do .frame-4 {
  align-items: flex-start;
    display: flex;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.mission-what-we-do .text-wrapper-8 {
    color: var(--neutral-10);
  font-family: var(--mobile-headlines-headline-2-font-family);
  font-size: var(--mobile-headlines-headline-2-font-size);
  font-style: var(--mobile-headlines-headline-2-font-style);
  font-weight: var(--mobile-headlines-headline-2-font-weight);
  letter-spacing: var(--mobile-headlines-headline-2-letter-spacing);
  line-height: var(--mobile-headlines-headline-2-line-height);
    position: relative;
}

.mission-what-we-do .eine-eigene-open {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.mission-what-we-do .frame-5 {
  align-items: flex-start;
  display: inline-flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
}

.mission-what-we-do .text-link-instance {
  font-family: "Inter Variable", Helvetica !important;
  font-size: 16px !important;
  font-style: unset !important;
  font-weight: 600 !important;
  letter-spacing: 0 !important;
  line-height: 26px !important;
}

.mission-what-we-do .design-component-instance-node {
  color: var(--neutral-10) !important;
  font-family: var(--copy-copy-large-regular-font-family) !important;
  font-size: var(--copy-copy-large-regular-font-size) !important;
  font-style: var(--copy-copy-large-regular-font-style) !important;
  font-weight: var(--copy-copy-large-regular-font-weight) !important;
  letter-spacing: var(--copy-copy-large-regular-letter-spacing) !important;
  line-height: var(--copy-copy-large-regular-line-height) !important;
}

.mission-what-we-do .p {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
  position: relative;
}

</style>
