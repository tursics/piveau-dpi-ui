<template>
  <div class="mission-what-we-do">
    <div class="section-title">
      <div class="was-wir-tun">WAS WIR TUN</div>
    </div>
    <div class="frame-2">
      <div class="div-3">
        <img class="img-4" alt="Icon opensource" src="https://c.animaapp.com/pXYPyMAq/img/icon-opensource.svg" />
        <div class="div-4">
          <div class="title">
            <div class="text-wrapper-11">Kompetenzen für Verwaltung</div>
          </div>
          <div class="div-wrapper-2">
            <p class="p">
              Wir bieten Beratung, Infrastruktur und Material, die das Daten teilen für Verwaltung und andere
              Organisationen unkompliziert möglich machen.
            </p>
          </div>
          <div class="link">
            <div class="div-wrapper-2">
              <a
                class="text-wrapper-12"
                href="https://open.bydata.de/datenteilen"
                rel="noopener noreferrer"
                target="_blank"
              >
                open.bydata.de/datenteilen
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="div-3">
        <img class="img-4" alt="Icon automation" src="https://c.animaapp.com/pXYPyMAq/img/icon-automation.svg" />
        <div class="div-4">
          <div class="title">
            <div class="text-wrapper-11">Innovation Lösungen</div>
          </div>
          <div class="div-wrapper-2">
            <p class="p">
              Wir entwickeln Lösungen mit State-of-the-Art Technologie, um Daten miteinander zu teilen und in einer
              datengetriebenen Welt sichtbar zu machen.
            </p>
          </div>
          <div class="div-wrapper-2">
            <a
              class="text-wrapper-12"
              href="https://open.bydata.de/datenvernetzen"
              rel="noopener noreferrer"
              target="_blank"
            >
              open.bydata.de/datenvernetzen
            </a>
          </div>
        </div>
      </div>
      <div class="div-3">
        <img class="img-4" alt="Icon support" src="https://c.animaapp.com/pXYPyMAq/img/icon-support.svg" />
        <div class="div-4">
          <div class="title">
            <div class="text-wrapper-11">Unterstützung für Datennutzung</div>
          </div>
          <div class="div-wrapper-2">
            <p class="p">
              Wir bringen Verwaltung, Wirschaft, Forschnung und Zivilgesellschaft an einen Tisch, um gemeinsam Daten
              sinnvoll einzusetzen.
            </p>
          </div>
          <div class="div-wrapper-2">
            <a
              class="text-wrapper-12"
              href="https://open.bydata.de/datennutzen"
              rel="noopener noreferrer"
              target="_blank"
            >
              open.bydata.de/datennutzen
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "MissionWhatWeDo",
});
</script>


<style scoped>

.mission-what-we-do {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 64px;
  padding: 80px 32px;
  position: relative;
  width: 100%;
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

.mission-what-we-do .div-3 {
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

.mission-what-we-do .div-4 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.mission-what-we-do .title {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.mission-what-we-do .text-wrapper-11 {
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

.mission-what-we-do .div-wrapper-2 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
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
  text-align: center;
}

.mission-what-we-do .link {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  position: relative;
  width: 100%;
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
