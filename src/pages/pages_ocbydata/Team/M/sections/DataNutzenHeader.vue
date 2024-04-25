<template>
  <div class="data-nutzen-header">
    <div class="frame-11">
      <p class="text-wrapper-17">Mit starker Unterstützung der byte</p>
    </div>
    <div class="team-short">
      <div class="frame-12">
        <div class="profile">
          <img class="photo" alt="Photo" src="/static/img/photo-20.svg" />
          <div class="title-and-name-5">
            <div class="text-wrapper-18">Alles-Möglich-Macherin</div>
            <div class="text-wrapper-19">Julia Radermacher</div>
          </div>
        </div>
        <div class="profile">
          <img class="photo" alt="Photo" src="/static/img/photo-21.svg" />
          <div class="title-and-name-5">
            <div class="text-wrapper-18">Sinn-Gestalter</div>
            <div class="text-wrapper-19">Kai Wanschura</div>
          </div>
        </div>
        <div class="profile">
          <img class="photo" alt="Photo" src="/static/img/photo-22.svg" />
          <div class="title-and-name-5">
            <div class="text-wrapper-18">Wolken-Architekt</div>
            <div class="text-wrapper-19">Patryk Brzoza</div>
          </div>
        </div>
        <div class="profile">
          <img class="photo" alt="Photo" src="/static/img/photo-23.svg" />
          <div class="title-and-name-5">
            <div class="text-wrapper-18">Daten-Jongleur</div>
            <div class="text-wrapper-19">Julian Grote</div>
          </div>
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

.data-nutzen-header .frame-11 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.data-nutzen-header .text-wrapper-17 {
    color: var(--blue-primaryblue-10);
  font-family: var(--headlines-headline-4-font-family);
  font-size: var(--headlines-headline-4-font-size);
  font-style: var(--headlines-headline-4-font-style);
  font-weight: var(--headlines-headline-4-font-weight);
  letter-spacing: var(--headlines-headline-4-letter-spacing);
  line-height: var(--headlines-headline-4-line-height);
    position: relative;
  text-align: center;
}

.data-nutzen-header .team-short {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.data-nutzen-header .frame-12 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 40px 40px;
  justify-content: space-between;
  position: relative;
  width: 100%;
}

.data-nutzen-header .profile {
  align-items: center;
  display: flex;
  flex: 1;
  flex-direction: column;
  flex-grow: 1;
  gap: 8px;
  position: relative;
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

.data-nutzen-header .text-wrapper-18 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-small-regular-font-family);
  font-size: var(--copy-copy-small-regular-font-size);
  font-style: var(--copy-copy-small-regular-font-style);
  font-weight: var(--copy-copy-small-regular-font-weight);
  letter-spacing: var(--copy-copy-small-regular-letter-spacing);
  line-height: var(--copy-copy-small-regular-line-height);
    position: relative;
  text-align: center;
}

.data-nutzen-header .text-wrapper-19 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-small-semibold-font-family);
  font-size: var(--copy-copy-small-semibold-font-size);
  font-style: var(--copy-copy-small-semibold-font-style);
  font-weight: var(--copy-copy-small-semibold-font-weight);
  letter-spacing: var(--copy-copy-small-semibold-letter-spacing);
  line-height: var(--copy-copy-small-semibold-line-height);
  position: relative;
  text-align: center;
}

</style>
