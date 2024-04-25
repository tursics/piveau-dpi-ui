<template>
  <div class="work-with-US">
    <div class="text-wrapper-20">Arbeite mit uns!</div>
    <img class="vector-4" alt="Vector" src="/static/img/vector-4.png"/>
    <div class="quote-2">
      <div class="frame-11">
        <Quote class="icon-instance-node"/>
        <div class="frame-12">
          <p class="text-wrapper-21">
            Open Data Präsenzen, greifbare Datensätze und durchdachte Unterstützung: So bringt man
            offene Daten zu den
            Menschen und stärkt ihre Nutzung wirklich!
          </p>
        </div>
      </div>
      <div class="elis">
        <img class="photo-2" alt="Photo" src="/static/img/photo-24.svg"/>
        <div class="title-and-name-7">
          <div class="text-wrapper-22">Els Breedstraet</div>
          <p class="text-wrapper-23">Head of Open Data Innovation and Outreach, European Union</p>
        </div>
      </div>
    </div>
    <div class="team">
      <Ruth class="design-component-instance-node-4" :hasTitleAndName="false"
            ruth="/static/img/ruth-3.svg"/>
      <div class="frame-13">
        <Bianca class="design-component-instance-node-4" :hasTitleAndName="false"
                bianca="/static/img/bianca-3.svg"/>
        <Mitarbyterin class="design-component-instance-node-4" :hasTitleAndName="false"/>
      </div>
      <Luis class="design-component-instance-node-4" :hasTitleAndName="false"
            luis="/static/img/luis-3.svg"/>
    </div>
    <div class="quote-3">
      <div class="frame-14">
        <Quote class="icon-instance-node"/>
        <div class="frame-15">
          <p class="text-wrapper-24">
            Mit dem hub.bydata stoßen wir Kontakte und Projekte mit Verwaltungen in unserer Region
            an. Echte Partner
            für zivilgesellschaftliches Engagement!
          </p>
        </div>
      </div>
      <div class="lukas">
        <img class="photo-2" alt="Photo" src="/static/img/photo-25.svg"/>
        <div class="title-and-name-6">
          <div class="text-wrapper-25">Lukas Himsel</div>
          <div class="text-wrapper-26">Open Knowledge Lab Nürnberg</div>
        </div>
      </div>
    </div>
    <ButtonOnlight
      :buttonText="buttonText"
      class="design-component-instance-node-4"
      :size="size"
      :state="state"
      :type="type"
    />
  </div>
</template>

<script lang="ts">
import Vue, {PropType} from "vue";
import Bianca from "../../components/Bianca.vue";
import ButtonOnlight from "../../components/ButtonOnlight.vue";
import Luis from "../../components/Luis.vue";
import Mitarbyterin from "../../components/Mitarbyterin.vue";
import Ruth from "../../components/Ruth.vue";
import Quote from "../../icons/Quote.vue";

export default Vue.extend({
  name: "WorkWithUs",
  components: {
    Bianca,
    ButtonOnlight,
    Luis,
    Mitarbyterin,
    Ruth,
    Quote,
  },
  props: {
    buttonText: {
      type: String,
      default: "Mit uns arbeiten",
    },
    size: {
      type: String,
      default: "large",
    },
    state: {
      type: String,
      default: "default",
    },
    type: {
      type: String,
      default: "secondary",
    },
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

.work-with-US .text-wrapper-20 {
  color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-1-font-family);
  font-size: var(--mobile-headlines-headline-1-font-size);
  font-style: var(--mobile-headlines-headline-1-font-style);
  font-weight: var(--mobile-headlines-headline-1-font-weight);
  letter-spacing: var(--mobile-headlines-headline-1-letter-spacing);
  line-height: var(--mobile-headlines-headline-1-line-height);
  position: relative;
  text-align: center;
}

.work-with-US .vector-4 {
  height: 733px;
  left: 0;
  position: absolute;
  top: 428px;
  width: 576px;
}

.work-with-US .quote-2 {
  align-items: flex-start;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.work-with-US .frame-11 {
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

.work-with-US .frame-12 {
  align-items: flex-start;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  max-width: 240px;
  position: relative;
  width: 100%;
}

.work-with-US .text-wrapper-21 {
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

.work-with-US .text-wrapper-22 {
  color: var(--neutral-10);
  font-family: var(--copy-copy-small-semibold-font-family);
  font-size: var(--copy-copy-small-semibold-font-size);
  font-style: var(--copy-copy-small-semibold-font-style);
  font-weight: var(--copy-copy-small-semibold-font-weight);
  letter-spacing: var(--copy-copy-small-semibold-letter-spacing);
  line-height: var(--copy-copy-small-semibold-line-height);
  position: relative;
}

.work-with-US .text-wrapper-23 {
  color: var(--neutral-10);
  font-family: var(--copy-copy-small-regular-font-family);
  font-size: var(--copy-copy-small-regular-font-size);
  font-style: var(--copy-copy-small-regular-font-style);
  font-weight: var(--copy-copy-small-regular-font-weight);
  letter-spacing: var(--copy-copy-small-regular-letter-spacing);
  line-height: var(--copy-copy-small-regular-line-height);
  position: relative;
}

.work-with-US .team {
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  gap: 32px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.work-with-US .design-component-instance-node-4 {
  flex: 0 0 auto !important;
}

.work-with-US .frame-13 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 40px;
  position: relative;
}

.work-with-US .quote-3 {
  align-items: flex-end;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.work-with-US .frame-14 {
  align-items: flex-end;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 8px;
  position: relative;
  width: 100%;
}

.work-with-US .frame-15 {
  align-items: flex-end;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  max-width: 240px;
  position: relative;
  width: 100%;
}

.work-with-US .text-wrapper-24 {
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

.work-with-US .text-wrapper-25 {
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

.work-with-US .text-wrapper-26 {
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

</style>
