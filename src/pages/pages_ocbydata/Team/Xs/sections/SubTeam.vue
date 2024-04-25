<template>
  <div class="sub-team">
    <div class="title-2">
      <p class="text-wrapper-15">Mit starker Unterstützung der byte</p>
    </div>
    <div class="profiles-3">
      <div class="div-5">
        <img class="photo" alt="Photo" src="/static/img/photo-20.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-16">Alles-Möglich-Macherin</div>
          <div class="text-wrapper-17">Julia Radermacher</div>
        </div>
      </div>
      <div class="div-6">
        <img class="photo" alt="Photo" src="/static/img/photo-21.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-16">Sinn-Gestalter</div>
          <div class="text-wrapper-17">Kai Wanschura</div>
        </div>
      </div>
      <div class="div-5">
        <img class="photo" alt="Photo" src="/static/img/photo-22.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-16">Wolken-Architekt</div>
          <div class="text-wrapper-17">Patryk Brzoza</div>
        </div>
      </div>
      <div class="div-6">
        <img class="photo" alt="Photo" src="/static/img/photo-23.svg" />
        <div class="title-and-name-5">
          <div class="text-wrapper-16">Daten-Jongleur</div>
          <div class="text-wrapper-17">Julian Grote</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "SubTeam",
});
</script>


<style scoped>
 .sub-team {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  padding: 40px 32px 80px;
  position: relative;
  width: 100%;
  z-index: 3;
}

.sub-team .title-2 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.sub-team .text-wrapper-15 {
    color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-4-font-family);
  font-size: var(--mobile-headlines-headline-4-font-size);
  font-style: var(--mobile-headlines-headline-4-font-style);
  font-weight: var(--mobile-headlines-headline-4-font-weight);
  letter-spacing: var(--mobile-headlines-headline-4-letter-spacing);
  line-height: var(--mobile-headlines-headline-4-line-height);
    position: relative;
}

.sub-team .profiles-3 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 40px;
  position: relative;
  width: 100%;
}

.sub-team .div-5 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  gap: 16px;
  position: relative;
  width: 100%;
}

.sub-team .photo {
  height: 72px;
  position: relative;
  width: 72px;
}

.sub-team .title-and-name-5 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
}

.sub-team .text-wrapper-16 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.sub-team .text-wrapper-17 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
  position: relative;
}

.sub-team .div-6 {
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
