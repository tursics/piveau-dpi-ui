<template>
  <div class="work-with-US">
    <div class="text-wrapper-21">Arbeite mit uns!</div>
    <div class="frame-15">
      <div class="frame-16">
        <Quote class="icon-instance-node" />
        <div class="frame-17">
          <p class="text-wrapper-22">
            Open Data Präsenzen, greifbare Datensätze und durchdachte Unterstützung: So bringt man offene Daten zu den
            Menschen und stärkt ihre Nutzung wirklich!
          </p>
        </div>
      </div>
      <div class="elis">
        <img class="photo-2" alt="Photo" src="/static/img/photo-24.svg" />
        <div class="title-and-name-7">
          <div class="text-wrapper-23">Els Breedstraet</div>
          <p class="text-wrapper-24">Head of Open Data Innovation and Outreach, European Union</p>
        </div>
      </div>
    </div>
    <img class="vector-4" alt="Vector" src="/static/img/vector-4.png" />
    <div class="frame-18">
      <Ruth
        class="design-component-instance-node-5"
        :hasTitleAndName="false"
        ruth="/static/img/ruth-3.svg"
        ruthClassName="design-component-instance-node-4"
      />
      <div class="frame-19">
        <Bianca
          :bianca="'/static/img/bianca-3.svg'"
          biancaClassName="design-component-instance-node-4"
          class="design-component-instance-node-5"
          :hasTitleAndName="false"
        />
        <Mitarbyterin
          class="design-component-instance-node-5"
          :hasTitleAndName="false"
          vector="/static/img/vector-57-3.png"
          vectorClassName="design-component-instance-node-4"
        />
      </div>
      <Luis
        class="design-component-instance-node-5"
        :hasTitleAndName="false"
        luis="/static/img/luis-3.svg"
        luisClassName="design-component-instance-node-4"
      />
    </div>
    <div class="frame-20">
      <div class="frame-21">
        <Quote class="icon-instance-node" />
        <div class="frame-22">
          <p class="text-wrapper-25">
            Mit dem hub.bydata stoßen wir Kontakte und Projekte mit Verwaltungen in unserer Region an. Echte Partner
            für zivilgesellschaftliches Engagement!
          </p>
        </div>
      </div>
      <div class="lukas">
        <img class="photo-2" alt="Photo" src="/static/img/photo-25.svg" />
        <div class="title-and-name-6">
          <div class="text-wrapper-26">Lukas Himsel</div>
          <div class="text-wrapper-27">Open Knowledge Lab Nürnberg</div>
        </div>
      </div>
    </div>
    <ButtonOnlight
      buttonText="Mit uns arbeiten"
      class="button-onlight-default"
      size="large"
      state="default"
      type="secondary"
    />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Quote from "../../icons/Quote.vue";
import Ruth from "../../components/Ruth.vue";
import Bianca from "../../components/Bianca.vue";
import Mitarbyterin from "../../components/Mitarbyterin.vue";
import Luis from "../../components/Luis.vue";
import ButtonOnlight from "../../components/ButtonOnlight.vue";

export default Vue.extend({
  name: "WorkWithUs",
  components: {
    Quote,
    Ruth,
    Bianca,
    Mitarbyterin,
    Luis,
    ButtonOnlight,
  },
});
</script>

<style scoped>
.work-with-US {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  padding: 160px 32px;
  position: relative;
  width: 100%;
}

.work-with-US .text-wrapper-21 {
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

.work-with-US .frame-15 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.work-with-US .frame-16 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 8px;
  position: relative;
  width: 100%;
}

.work-with-US .icon-instance-node {
  height: 22px !important;
  position: relative !important;
  width: 28px !important;
}

.work-with-US .frame-17 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  max-width: 240px;
  position: relative;
  width: 100%;
}

.work-with-US .text-wrapper-22 {
    color: var(--neutral-10);
  font-family: "Inter Variable", Helvetica;
  font-size: 16px;
  font-style: italic;
  font-weight: 300;
  letter-spacing: 0;
  line-height: 24px;
    position: relative;
}

.work-with-US .elis {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.work-with-US .photo-2 {
  height: 72px;
  position: relative;
  width: 72px;
}

.work-with-US .title-and-name-6 {
  align-items: flex-end;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.work-with-US .title-and-name-7 {
  align-items: flex-start;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.work-with-US .text-wrapper-23 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-small-semibold-font-family);
  font-size: var(--copy-copy-small-semibold-font-size);
  font-style: var(--copy-copy-small-semibold-font-style);
  font-weight: var(--copy-copy-small-semibold-font-weight);
  letter-spacing: var(--copy-copy-small-semibold-letter-spacing);
  line-height: var(--copy-copy-small-semibold-line-height);
    position: relative;
}

.work-with-US .text-wrapper-24 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-small-regular-font-family);
  font-size: var(--copy-copy-small-regular-font-size);
  font-style: var(--copy-copy-small-regular-font-style);
  font-weight: var(--copy-copy-small-regular-font-weight);
  letter-spacing: var(--copy-copy-small-regular-letter-spacing);
  line-height: var(--copy-copy-small-regular-line-height);
  position: relative;
}

.work-with-US .vector-4 {
  height: 733px;
  left: 62px;
  position: absolute;
  top: 423px;
  width: 644px;
}

.work-with-US .frame-18 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  gap: 32px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.work-with-US .design-component-instance-node-4 {
  height: 120px !important;
  width: 105px !important;
}

.work-with-US .design-component-instance-node-5 {
  flex: 0 0 auto !important;
  gap: 24px !important;
}

.work-with-US .frame-19 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 40px;
  position: relative;
}

.work-with-US .frame-20 {
  align-items: flex-end;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.work-with-US .frame-21 {
  align-items: flex-end;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 8px;
  position: relative;
  width: 100%;
}

.work-with-US .frame-22 {
  align-items: flex-end;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  max-width: 240px;
  position: relative;
  width: 100%;
}

.work-with-US .text-wrapper-25 {
    color: var(--neutral-10);
  font-family: "Inter Variable", Helvetica;
  font-size: 16px;
  font-style: italic;
  font-weight: 300;
  letter-spacing: 0;
  line-height: 24px;
    position: relative;
  text-align: right;
}

.work-with-US .lukas {
  align-items: flex-end;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  position: relative;
  width: 100%;
}

.work-with-US .text-wrapper-26 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-small-semibold-font-family);
  font-size: var(--copy-copy-small-semibold-font-size);
  font-style: var(--copy-copy-small-semibold-font-style);
  font-weight: var(--copy-copy-small-semibold-font-weight);
  letter-spacing: var(--copy-copy-small-semibold-letter-spacing);
  line-height: var(--copy-copy-small-semibold-line-height);
    position: relative;
  text-align: right;
}

.work-with-US .text-wrapper-27 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-small-regular-font-family);
  font-size: var(--copy-copy-small-regular-font-size);
  font-style: var(--copy-copy-small-regular-font-style);
  font-weight: var(--copy-copy-small-regular-font-weight);
  letter-spacing: var(--copy-copy-small-regular-letter-spacing);
  line-height: var(--copy-copy-small-regular-line-height);
  position: relative;
  text-align: right;
}

.work-with-US .button-onlight-default {
  flex: 0 0 auto !important;
}

</style>
