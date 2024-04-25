<template>
  <div class="by-data">
    <div class="by-data-wrapper">
      <div class="text-wrapper-13">BY DATA</div>
    </div>
    <div class="data">
      <div class="div-5">
        <div class="text-wrapper-14">5066</div>
        <div class="text-wrapper-15">Datensätze</div>
      </div>
      <div class="div-5">
        <div class="text-wrapper-14">11674</div>
        <div class="text-wrapper-15">Distributionen</div>
      </div>
      <div class="div-5">
        <div class="text-wrapper-14">3</div>
        <div class="text-wrapper-15">Schnittstellen</div>
      </div>
      <div class="div-5">
        <div class="text-wrapper-14">73</div>
        <div class="text-wrapper-15">Datenbereitsteller</div>
      </div>
      <div class="div-5">
        <div class="text-wrapper-14">5</div>
        <div class="text-wrapper-15">Use cases</div>
      </div>
      <div class="div-5">
        <div class="text-wrapper-14">22</div>
        <div class="text-wrapper-15">Events</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "ByData",
});
</script>


<style scoped>


.by-data {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  padding: 80px 32px;
  position: relative;
  width: 100%;
}

.by-data .by-data-wrapper {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.by-data .text-wrapper-13 {
    color: var(--neutral-10);
  font-family: var(--headlines-caption-font-family);
  font-size: var(--headlines-caption-font-size);
  font-style: var(--headlines-caption-font-style);
  font-weight: var(--headlines-caption-font-weight);
  letter-spacing: var(--headlines-caption-letter-spacing);
  line-height: var(--headlines-caption-line-height);
    position: relative;
}

.by-data .data {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  position: relative;
  width: 100%;
}

.by-data .div-5 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.by-data .text-wrapper-14 {
    color: var(--neutral-10);
  font-family: var(--mobile-headlines-headline-1-font-family);
  font-size: var(--mobile-headlines-headline-1-font-size);
  font-style: var(--mobile-headlines-headline-1-font-style);
  font-weight: var(--mobile-headlines-headline-1-font-weight);
  letter-spacing: var(--mobile-headlines-headline-1-letter-spacing);
  line-height: var(--mobile-headlines-headline-1-line-height);
    position: relative;
}

.by-data .text-wrapper-15 {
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
