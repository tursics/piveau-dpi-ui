<template>
  <div class="by-data">
    <div class="text-wrapper-13">BY DATA</div>
    <div class="frame-4">
      <div class="frame-5">
        <div class="text-wrapper-14">5066</div>
        <div class="text-wrapper-15">Datensätze</div>
      </div>
      <div class="frame-6">
        <div class="text-wrapper-14">11674</div>
        <div class="text-wrapper-15">Distributionen</div>
      </div>
      <div class="frame-7">
        <div class="text-wrapper-14">3</div>
        <div class="text-wrapper-15">Schnittstellen</div>
      </div>
    </div>
    <div class="frame-4">
      <div class="frame-5">
        <div class="text-wrapper-14">73</div>
        <div class="text-wrapper-15">Datenbereitsteller</div>
      </div>
      <div class="frame-6">
        <div class="text-wrapper-14">5</div>
        <div class="text-wrapper-15">Use cases</div>
      </div>
      <div class="frame-7">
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
  gap: 64px;
  padding: 80px 32px;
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
  text-align: center;
}

.by-data .frame-4 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  justify-content: space-between;
  position: relative;
  width: 100%;
}

.by-data .frame-5 {
  align-items: center;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 8px;
  position: relative;
}

.by-data .text-wrapper-14 {
    color: var(--neutral-10);
  font-family: var(--headlines-headline-1-font-family);
  font-size: var(--headlines-headline-1-font-size);
  font-style: var(--headlines-headline-1-font-style);
  font-weight: var(--headlines-headline-1-font-weight);
  letter-spacing: var(--headlines-headline-1-letter-spacing);
  line-height: var(--headlines-headline-1-line-height);
    position: relative;
  text-align: center;
}

.by-data .text-wrapper-15 {
    color: var(--neutral-10);
  font-family: var(--headlines-headline-5-font-family);
  font-size: var(--headlines-headline-5-font-size);
  font-style: var(--headlines-headline-5-font-style);
  font-weight: var(--headlines-headline-5-font-weight);
  letter-spacing: var(--headlines-headline-5-letter-spacing);
  line-height: var(--headlines-headline-5-line-height);
  position: relative;
  text-align: center;
}

.by-data .frame-6 {
  align-items: flex-start;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 8px;
  padding: 80px 0px 0px;
  position: relative;
}

.by-data .frame-7 {
  align-items: flex-start;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 8px;
  position: relative;
}

</style>
