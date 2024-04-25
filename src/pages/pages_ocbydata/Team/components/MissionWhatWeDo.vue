<template>
  <div class="mission-what-we-do">
    <div v-if="hasSectionTitle" class="section-title">
      <div class="was-wir-tun">WAS WIR TUN</div>
    </div>

    <div class="frame-2">
      <div class="frame-3">
        <img class="img-4" alt="Icon users" src="/static/img/icon-opensource.svg" />
        <div class="frame-4">
          <div class="div-wrapper">
            <div :class="['text-wrapper-9', divClassName]">{{ text }}</div>
          </div>
          <div class="frame-5">
            <p class="text-wrapper-10">{{ text1 }}</p>
          </div>
          <div class="frame-6">
            <div class="frame-5">
              <a
                :class="['text-wrapper-11', divClassNameOverride]"
                :href="href"
                rel="noopener noreferrer"
                target="_blank"
              >
                augsburg.bydata.de
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="frame-3">
        <img class="img-4" alt="Frame" src="/static/img/frame.svg" />
        <div class="frame-4">
          <div class="div-wrapper">
            <div class="text-wrapper-9">{{ text2 }}</div>
          </div>
          <div class="frame-5">
            <p class="text-wrapper-10">{{ text3 }}</p>
          </div>
          <div class="frame-5">
            <div class="text-wrapper-12">open.bydata.de/info</div>
          </div>
        </div>
      </div>
      <div class="frame-3">
        <img class="img-4" alt="Icon support" :src="iconSupport" />
        <div class="frame-4">
          <div class="div-wrapper">
            <div :class="['text-wrapper-9', divClassName2]">{{ text4 }}</div>
          </div>
          <div class="frame-5">
            <p class="text-wrapper-10">{{ text5 }}</p>
          </div>
          <div class="frame-5">
            <div class="text-wrapper-12">open.bydata.de/info</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "MissionWhatWeDo",
  props: {
    className: {
      type: String,
      default: "",
    },
    hasSectionTitle: {
      type: Boolean,
      default: true,
    },
    hasIconUsers: {
      type: Boolean,
      default: true,
    },
    divClassName: {
      type: String,
      default: "",
    },
    text: {
      type: String,
      default: "[you] bydata",
    },
    text1: {
      type: String,
      default: "Eine eigene Open Data Präsenz für bayerische Datenbereitsteller. Individualisiert, kostenlos, integriert in unsere Infrastruktur.",
    },
    divClassNameOverride: {
      type: String,
      default: "",
    },
    text2: {
      type: String,
      default: "Beratung",
    },
    text3: {
      type: String,
      default: "In drei speziellen Angeboten und natürlich individuell.",
    },
    iconSupport: {
      type: String,
      default: "/static/img/icon-support.svg",
    },
    divClassName2: {
      type: String,
      default: "",
    },
    text4: {
      type: String,
      default: "Handreichungen",
    },
    text5: {
      type: String,
      default: "Praxinahe Hilfstellungen, um mit Daten in eurer Verwaltung loszulegen.",
    },
    href: {
      type: String,
      default: "",
    },
  },
});
</script>


<style scoped>
.mission-what-we-do {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 64px;
  padding: 80px 32px 160px;
  position: relative;
}

.mission-what-we-do .section-title {
  align-items: center;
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
  text-align: center;
}

.mission-what-we-do .frame-2 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  gap: 48px;
  position: relative;
  width: 100%;
}

.mission-what-we-do .frame-3 {
  align-items: center;
    display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 48px;
  position: relative;
}

.mission-what-we-do .img-4 {
  height: 64px;
  position: relative;
  width: 64px;
}

.mission-what-we-do .frame-4 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.mission-what-we-do .div-wrapper {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.mission-what-we-do .text-wrapper-9 {
    color: var(--neutral-10);
  font-family: var(--headlines-headline-3-font-family);
  font-size: var(--headlines-headline-3-font-size);
  font-style: var(--headlines-headline-3-font-style);
  font-weight: var(--headlines-headline-3-font-weight);
  letter-spacing: var(--headlines-headline-3-letter-spacing);
  line-height: var(--headlines-headline-3-line-height);
    position: relative;
  text-align: center;
}

.mission-what-we-do .frame-5 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.mission-what-we-do .text-wrapper-10 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
  text-align: center;
}

.mission-what-we-do .frame-6 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  position: relative;
  width: 100%;
}

.mission-what-we-do .text-wrapper-11 {
    color: var(--violetviolet-30);
  font-family: "Inter Variable", Helvetica;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 28px;
    position: relative;
  text-align: center;
}

.mission-what-we-do .text-wrapper-12 {
    color: var(--violetviolet-30);
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
    position: relative;
  text-align: center;
}

</style>
