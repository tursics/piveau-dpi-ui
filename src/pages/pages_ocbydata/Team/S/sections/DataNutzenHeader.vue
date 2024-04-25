<template>
  <div class="data-nutzen-header">
    <div class="frame-9">
      <p class="text-wrapper-16">Mit starker Unterstützung der byte</p>
    </div>
    <div class="frame-10">
      <div class="div-5">
        <img class="photo" alt="Photo" src="/static/img/photo-20.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-17">Alles-Möglich-Macherin</div>
          <div class="text-wrapper-18">Julia Radermacher</div>
        </div>
      </div>
      <div class="div-6">
        <img class="photo" alt="Photo" src="/static/img/photo-21.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-17">Sinn-Gestalter</div>
          <div class="text-wrapper-18">Kai Wanschura</div>
        </div>
      </div>
      <div class="div-5">
        <img class="photo" alt="Photo" src="/static/img/photo-22.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-17">Wolken-Architekt</div>
          <div class="text-wrapper-18">Patryk Brzoza</div>
        </div>
      </div>
      <div class="div-6">
        <img class="photo" alt="Photo" src="/static/img/photo-23.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-17">Daten-Jongleur</div>
          <div class="text-wrapper-18">Julian Grote</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "DataNutzenHeader",
});
</script>


<style scoped>
 .data-nutzen-header {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  padding: 40px 32px 80px;
  position: relative;
  width: 100%;
}

.data-nutzen-header .frame-9 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.data-nutzen-header .text-wrapper-16 {
    color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-4-font-family);
  font-size: var(--mobile-headlines-headline-4-font-size);
  font-style: var(--mobile-headlines-headline-4-font-style);
  font-weight: var(--mobile-headlines-headline-4-font-weight);
  letter-spacing: var(--mobile-headlines-headline-4-letter-spacing);
  line-height: var(--mobile-headlines-headline-4-line-height);
    position: relative;
}

.data-nutzen-header .frame-10 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 40px;
  position: relative;
  width: 100%;
}

.data-nutzen-header .div-5 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  gap: 16px;
  position: relative;
  width: 100%;
}

.data-nutzen-header .photo {
  height: 72px;
  position: relative;
  width: 72px;
}

.data-nutzen-header .title-and-name-5 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
}

.data-nutzen-header .text-wrapper-17 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.data-nutzen-header .text-wrapper-18 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
  position: relative;
}

.data-nutzen-header .div-6 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  gap: 16px;
  justify-content: flex-end;
  padding: 0px 0px 0px 64px;
  position: relative;
  width: 100%;
}

</style>
