<template>
  <div class="frame">
    <div class="div-2">
      <div class="group">
        <div class="overlap-group">
          <img class="vector" alt="Vector" src="/static/img/vector-84.svg" />
          <img class="vector-2" alt="Vector" src="/static/img/vector-88.svg" />
          <img class="vector-3" alt="Vector" src="/static/img/vector-87.svg" />
          <img class="vector-4" alt="Vector" src="/static/img/vector-85.svg" />
          <img class="vector-5" alt="Vector" src="/static/img/vector-86.svg" />
        </div>
      </div>
      <div class="div-3">
        <div class="text-wrapper-2">Wir enablen Bayern</div>
        <p class="p">Offene Daten zu teilen und zu nutzen</p>
        <div class="div-4">
          <div class="text-wrapper-3">-&gt; open.bydata</div>
          <div class="text-wrapper-3">-&gt; Beratung</div>
          <div class="text-wrapper-3">-&gt; Showcase</div>
        </div>
      </div>
      <div class="div-5">
        <div class="div-6">
          <img class="image" alt="Image" src="/static/img/image.svg" />
          <div class="div-wrapper">
            <p class="text-wrapper-4">Fragen oder Ideen? Ich freue mich auf ein Gespräch!</p>
          </div>
        </div>
        <div class="bianca-2">
          <Bianca
            :bianca="'/static/img/bianca-2.svg'"
            biancaClassName="design-component-instance-node"
            className="bianca-instance"
            :hasTitleAndName="false"
          />
          <div class="title-and-name-2">
            <div class="text-wrapper-5">Datenvernetzerin</div>
            <div class="text-wrapper-6">Bianca Sammer</div>
          </div>
        </div>
      </div>
      <ButtonOnlight
        buttonText="Eine Nachricht schreiben"
        className="button-onlight-default"
        divClassName="button-onlight-instance"
        size="large"
        state="default"
        type="secondary"
      />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Bianca from "@/pages/pages_ocbydata/Home/components/Bianca.vue";
import ButtonOnlight from "@/pages/pages_ocbydata/Home/components/ButtonOnlight.vue";
export default Vue.extend({
  name: "Frame",
  components: {
    Bianca,
    ButtonOnlight,
  },
});
</script>


<style>
.frame {
  align-items: center;
  display: flex;
  justify-content: center;
  padding: 160px 80px;
  position: relative;
}

.frame .div-2 {
  align-items: flex-start;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 48px;
  justify-content: center;
  max-width: 1280px;
  position: relative;
}

.frame .group {
  height: 948px;
  left: 557px;
  position: absolute;
  top: -170px;
  width: 711px;
}

.frame .overlap-group {
  background-image: url(./iso-grid-masked.svg);
  background-size: 100% 100%;
  height: 927px;
  position: relative;
  top: 10px;
  width: 563px;
}

.frame .vector {
  height: 32px;
  left: 168px;
  position: absolute;
  top: 570px;
  width: 56px;
}

.frame .vector-2 {
  height: 32px;
  left: 420px;
  position: absolute;
  top: 522px;
  width: 56px;
}

.frame .vector-3 {
  height: 32px;
  left: 364px;
  position: absolute;
  top: 458px;
  width: 28px;
}

.frame .vector-4 {
  height: 48px;
  left: 308px;
  position: absolute;
  top: 298px;
  width: 28px;
}

.frame .vector-5 {
  height: 32px;
  left: 420px;
  position: absolute;
  top: 666px;
  width: 28px;
}

.frame .div-3 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.frame .text-wrapper-2 {
    color: var(--blue-primaryblue-10);
  font-family: var(--headlines-headline-1-font-family);
  font-size: var(--headlines-headline-1-font-size);
  font-style: var(--headlines-headline-1-font-style);
  font-weight: var(--headlines-headline-1-font-weight);
  letter-spacing: var(--headlines-headline-1-letter-spacing);
  line-height: var(--headlines-headline-1-line-height);
    position: relative;
}

.frame .p {
    color: var(--blue-primaryblue-10);
  font-family: var(--headlines-headline-4-font-family);
  font-size: var(--headlines-headline-4-font-size);
  font-style: var(--headlines-headline-4-font-style);
  font-weight: var(--headlines-headline-4-font-weight);
  letter-spacing: var(--headlines-headline-4-letter-spacing);
  line-height: var(--headlines-headline-4-line-height);
  position: relative;
}

.frame .div-4 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  gap: 32px;
  position: relative;
  width: 100%;
}

.frame .text-wrapper-3 {
  color: var(--blue-primaryblue-60-primary);
  font-family: "Inter-Bold", Helvetica;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 24px;
    position: relative;
  white-space: nowrap;
  width: fit-content;
}

.frame .div-5 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  position: relative;
  width: 100%;
}

.frame .div-6 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 8px;
  max-width: 432px;
  position: relative;
  width: 100%;
}

.frame .image {
  height: 23.11px;
  position: relative;
  width: 29.23px;
}

.frame .div-wrapper {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.frame .text-wrapper-4 {
    color: var(--neutral-10);
  font-family: "Inter-LightItalic", Helvetica;
  font-size: 32px;
  font-style: italic;
  font-weight: 300;
  letter-spacing: 0;
  line-height: 48px;
    position: relative;
}

.frame .bianca-2 {
  align-items: center;
  display: inline-flex;
  flex: 0 0 auto;
  gap: 16px;
  position: relative;
}

.frame .bianca-instance {
  flex: 0 0 auto !important;
  gap: 24px !important;
}

.frame .design-component-instance-node {
  height: 120px !important;
  width: 105px !important;
}

.frame .title-and-name-2 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
}

.frame .text-wrapper-5 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-small-regular-font-family);
  font-size: var(--copy-copy-small-regular-font-size);
  font-style: var(--copy-copy-small-regular-font-style);
  font-weight: var(--copy-copy-small-regular-font-weight);
  letter-spacing: var(--copy-copy-small-regular-letter-spacing);
  line-height: var(--copy-copy-small-regular-line-height);
    position: relative;
}

.frame .text-wrapper-6 {
    color: var(--neutral-10);
  font-family: "Inter-Bold", Helvetica;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 26px;
  position: relative;
}

.frame .button-onlight-default {
  flex: 0 0 auto !important;
}

.frame .button-onlight-instance {
  font-family: "Inter-Bold", Helvetica !important;
  font-size: 16px !important;
  font-style: unset !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
  line-height: 26px !important;
}

</style>
