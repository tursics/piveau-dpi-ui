<template>
  <div class="main-team">
    <div class="title">
      <img class="vector-3" alt="Vector" src="/static/img/vector-3.png" />
      <p class="p">Das open bydata competence center</p>
    </div>
    <div class="profiles-2">
      <div class="frame-8">
        <div class="div-2">
          <div class="div-3">
            <Quote class="quote-instance" />
            <div class="frame-9">
              <p class="text-wrapper-15">Ich bringe Communities zusammen, um Open Data sinnvoll einzusetzen.</p>
            </div>
          </div>
          <Bianca bianca="/static/img/bianca-2.svg" class="design-component-instance-node-3" />
        </div>
        <div class="ruth-2">
          <div class="div-3">
            <Quote class="quote-instance" />
            <div class="frame-10">
              <p class="text-wrapper-15">
                Ich helfe Bereitstellern, ihre Daten in hoher Qualität sichtbar zu machen.
              </p>
            </div>
          </div>
          <Ruth class="design-component-instance-node-3" ruth="/static/img/ruth-2.svg" />
        </div>
      </div>
      <div class="frame-8">
        <div class="div-2">
          <div class="div-3">
            <Quote class="quote-instance" />
            <div class="frame-9">
              <p class="text-wrapper-16">Ich schaffe die Infrastruktur für das Datenteilen in Bayern.</p>
            </div>
          </div>
          <Luis class="design-component-instance-node-3" luis="/static/img/luis-2.svg" />
        </div>
        <div class="mitarbyterin-2">
          <div class="div-3">
            <Quote class="quote-instance" />
            <div class="frame-10">
              <p class="text-wrapper-15">Ich setze mich für die Öffnung von Daten ein und unterstütze dabei.</p>
            </div>
          </div>
          <Mitarbyterin class="design-component-instance-node-3" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Bianca from "../../components/Bianca.vue";
import Luis from "../../components/Luis.vue";
import Mitarbyterin from "../../components/Mitarbyterin.vue";
import Ruth from "../../components/Ruth.vue";
import Quote from "../../icons/Quote.vue";

export default Vue.extend({
  name: "MainTeam",
  components: {
    Bianca,
    Luis,
    Mitarbyterin,
    Ruth,
    Quote,
  },
});
</script>


<style scoped>
 .main-team {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  padding: 80px 32px 40px;
  position: relative;
  width: 100%;
}

.main-team .title {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.main-team .vector-3 {
  height: 190px;
  left: 538px;
  position: absolute;
  top: -25px;
  width: 166px;
}

.main-team .p {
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

.main-team .profiles-2 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.main-team .frame-8 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  gap: 64px;
  position: relative;
  width: 100%;
}

.main-team .div-2 {
  align-items: flex-start;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 16px;
  position: relative;
}

.main-team .div-3 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 8px;
  position: relative;
  width: 100%;
}

.main-team .quote-instance {
  height: 22px !important;
  position: relative !important;
  width: 28px !important;
}

.main-team .frame-9 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.main-team .text-wrapper-15 {
    color: var(--neutral-10);
  font-family: "Inter Variable", Helvetica;
  font-size: 21px;
  font-style: italic;
  font-weight: 300;
  letter-spacing: 0;
  line-height: 31.5px;
    position: relative;
}

.main-team .design-component-instance-node-3 {
  flex: 0 0 auto !important;
}

.main-team .ruth-2 {
  align-items: flex-start;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 16px;
  justify-content: center;
  padding: 80px 0px 0px;
  position: relative;
}

.main-team .frame-10 {
  align-items: flex-end;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.main-team .text-wrapper-16 {
  color: var(--neutral-10);
  font-family: "Inter Variable", Helvetica;
  font-size: 21px;
  font-style: italic;
  font-weight: 300;
  letter-spacing: 0;
  line-height: 31.5px;
    position: relative;
  width: 240px;
}

.main-team .mitarbyterin-2 {
  align-items: flex-start;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 16px;
  padding: 80px 0px 0px;
  position: relative;
}

</style>
