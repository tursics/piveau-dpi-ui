<template>
  <div class="what-we-do">
    <div class="div-wrapper-2">
      <div class="was-wir-tun">WAS WIR TUN</div>
    </div>
    <div class="frame-3">
      <div class="div-4">
        <img class="img-4" alt="Icon opensource" src="/static/img/icon-opensource.svg" />
        <div class="content">
          <div class="div-wrapper-2">
            <div class="text-wrapper-12">Kompetenzen für Verwaltung</div>
          </div>
          <div class="div-wrapper-2">
            <p class="text-wrapper-13">
              Wir bieten Beratung, Infrastruktur und Material, die das Daten teilen für Verwaltung und andere
              Organisationen unkompliziert möglich machen.
            </p>
          </div>
          <div class="link">
            <TextLink
              class="text-link-instance"
              divClassName="text-link-2"
              href="https://open.bydata.de/datenteilen"
              state="default"
              text="open.bydata.de/datenteilen"
            />
          </div>
        </div>
      </div>
      <div class="div-4">
        <img class="img-4" alt="Icon automation" src="/static/img/icon-automation.svg" />
        <div class="content">
          <div class="text-wrapper-12">Innovation Lösungen</div>
          <p class="text">
            Wir entwickeln Lösungen mit State-of-the-Art Technologie, um Daten miteinander zu teilen und in einer
            datengetriebenen Welt sichtbar zu machen.
          </p>
          <div class="link">
            <div class="open-bydata-de-info-wrapper">
              <p class="open-bydata-de-info-2">
                <a href="https://open.bydata.de/datenvernetzen" rel="noopener noreferrer" target="_blank">
                  <span class="span">open.bydata.de/</span>
                </a>
                <span class="span">datenvernetzen</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="div-4">
        <img class="img-4" alt="Icon support" src="/static/img/icon-support.svg" />
        <div class="content">
          <div class="text-wrapper-12">Unterstützung für Datennutzung</div>
          <p class="text">
            Wir bringen Verwaltung, Wirschaft, Forschnung und Zivilgesellschaft an einen Tisch, um gemeinsam Daten
            sinnvoll einzusetzen.
          </p>
          <div class="link">
            <TextLink
              class="text-link-instance"
              divClassName="text-link-2"
              href="https://open.bydata.de/datennutzen"
              state="default"
              text="open.bydata.de/datennutzen"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import TextLink from "../../components/TextLink.vue";

export default Vue.extend({
  name: "WhatWeDo",
  components: {
    TextLink,
  },
});
</script>


<style scoped>

 .what-we-do {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  padding: 80px 32px;
  position: relative;
  width: 100%;
}

.what-we-do .div-wrapper-2 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.what-we-do .was-wir-tun {
    color: var(--neutral-10);
  font-family: var(--headlines-caption-font-family);
  font-size: var(--headlines-caption-font-size);
  font-style: var(--headlines-caption-font-style);
  font-weight: var(--headlines-caption-font-weight);
  letter-spacing: var(--headlines-caption-letter-spacing);
  line-height: var(--headlines-caption-line-height);
    position: relative;
}

.what-we-do .frame-3 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 80px;
  position: relative;
  width: 100%;
}

.what-we-do .div-4 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.what-we-do .img-4 {
  height: 64px;
  position: relative;
  width: 64px;
}

.what-we-do .content {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.what-we-do .text-wrapper-12 {
    color: var(--neutral-10);
  font-family: var(--mobile-headlines-headline-2-font-family);
  font-size: var(--mobile-headlines-headline-2-font-size);
  font-style: var(--mobile-headlines-headline-2-font-style);
  font-weight: var(--mobile-headlines-headline-2-font-weight);
  letter-spacing: var(--mobile-headlines-headline-2-letter-spacing);
  line-height: var(--mobile-headlines-headline-2-line-height);
    position: relative;
}

.what-we-do .text-wrapper-13 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.what-we-do .link {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  position: relative;
  width: 100%;
}

.what-we-do .text-link-instance {
  align-self: stretch !important;
  width: 100% !important;
}

.what-we-do .text-link-2 {
  font-family: "Inter Variable", Helvetica !important;
  font-size: 16px !important;
  font-style: unset !important;
  font-weight: 600 !important;
  letter-spacing: 0 !important;
  line-height: 26px !important;
  width: 512px !important;
}

.what-we-do .text {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
  position: relative;
}

.what-we-do .open-bydata-de-info-wrapper {
    height: 26px;
  position: relative;
  width: 100%;
}

.what-we-do .open-bydata-de-info-2 {
  color: var(--violetviolet-30);
  font-family: "Inter Variable", Helvetica;
  font-size: 16px;
  font-weight: 600;
  left: 0;
  letter-spacing: 0;
  line-height: 26px;
  position: absolute;
  top: -1px;
  width: 512px;
}

.what-we-do .span {
  color: #f9cafc;
  font-family: "Inter Variable", Helvetica;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 26px;
}

</style la>
