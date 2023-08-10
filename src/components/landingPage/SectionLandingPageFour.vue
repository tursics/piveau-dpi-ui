<template>
  <SectionLandingPageBase small class="bayern-landing-page__section bayern-landing-page__section--four">
    <template #title>
      Ein besseres Bayern durch Daten:<br />Einfach, vertrauenswürdig, vernetzt.
    </template>
    <div class="community-strength-container d-flex flex-wrap flex-row text-center justify-content-center">
      <div class="community-strength w-100">
        <p class="by-copy-large-regular text-by-neutral-5 text-center">Als Open-Data-Team für den Freistaat Bayern stärken
          wir Kompetenzen in der Verwaltung, entwickeln innovative Lösungen für vernetzte Daten im Sinne von Linked Open
          Data und schaffen gemeinsam mit Open-Data-Communities echten Mehrwert.</p>
      </div>
      <div class="d-flex flex-column align-items-center justify-content-center">
        <div class="avatar-container d-flex flex-wrap justify-content-center w-100">
          <div class="avatar avatar--one"></div>
          <div class="avatar avatar--two"></div>
          <div class="avatar avatar--three"></div>
          <div class="avatar avatar--four"></div>
          <div class="avatar avatar--five"></div>
        </div>
        <a class="btn btn-link btn-mail btn--landing-page by-copy-large-bold" href="mailto:open-data@byte.bayern">Eine Nachricht schreiben</a>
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

    &--one {
      background: url('../../assets/img/face1.jpg') no-repeat;
    }
    &--two {
      background: url('../../assets/img/face2.jpg') no-repeat;
    }
    // &--three {
    //   background: url('../../assets/img/face3.jpg') no-repeat;
    // }
    &--four {
      background: url('../../assets/img/face4.jpg') no-repeat;
    }
    &--five {
      background: url('../../assets/img/face5.jpg') no-repeat;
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