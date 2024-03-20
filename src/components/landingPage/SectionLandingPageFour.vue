<template>
  <SectionLandingPageBase small class="bayern-landing-page__section bayern-landing-page__section--four">
    <template #title>
      Ein besseres Bayern durch Daten:<br />Einfach, vertrauenswürdig, vernetzt.
    </template>
    <div class="community-strength-container d-flex flex-wrap flex-row text-center justify-content-center">
      <div class="community-strength w-100">
        <p class="by-copy-large-regular text-by-neutral-5 text-center">Als Open-Data-Team für den Freistaat Bayern stärken
          wir Kompetenzen in der Verwaltung, entwickeln innovative Lösungen für vernetzte Daten im Sinne von Linked Open
          Data und schaffen gemeinsam mit Open-Data-Communities echten Mehrwert.
          <br><br>
          Triff uns beim <a href="/events/open-data-day-muenchen-2024">Open Data Day München 2024</a> und tauche mit uns und Datenbegeisterten aus der Region in die Welt der Daten ein!
          </p>
      </div>
      <div class="d-flex flex-column align-items-center justify-content-center">
        <div class="avatar-container d-flex flex-wrap justify-content-center w-100">
          <div class="avatar avatar--one"></div>
          <div class="avatar avatar--two"></div>
          <div class="avatar avatar--three"></div>
          <div class="avatar avatar--four"></div>
          <div class="avatar avatar--five"></div>
        </div>
        <a class="by-btn-primary-large-dark btn-mail" href="mailto:openbydata@byte.bayern">Eine Nachricht schreiben</a>
      </div>
    </div>
  </SectionLandingPageBase>
</template>

<script>
import { defineComponent } from 'vue';
import SectionLandingPageBase from './SectionLandingPageBase.vue';

export default defineComponent({
  components: {
    SectionLandingPageBase
  }
});

</script>

<style lang="scss" scoped>
.community-strength-container {
  gap: 2.5rem;
}

.avatar-container {
  gap: 2rem;
  padding: 0 2rem;
  margin-bottom: 2.5rem;

  .avatar {
    display: grid;
    place-items: center;
    width: 6rem;
    height: 6rem;
    border-radius: 50%;
    background-color: #C4C4C4;

    @each $num, $img in (one: "face1", two: "face2", three: "face3", four: "face4", five: "face5") {
      &--#{$num} {
        background: url('../../assets/img/#{$img}.jpg') lightgray 50% / cover no-repeat;
      }
    }
  }
}

.btn-mail {
  display: flex;
  align-items: center;
  background-color: var(--by-neutral-5);
  color: var(--by-neutral-100);

  &::before {
    content: '';
    width: 24px;
    height: 24px;
    margin-right: .5rem;
    background: url('../../assets/img/envelope.svg') no-repeat;
  }
}
</style>