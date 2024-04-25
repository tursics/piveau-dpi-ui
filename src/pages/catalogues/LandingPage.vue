<template>
  <div class="bayern-odp-landing-page p-0">

    <section class="bayern-odp-landing-page__section bayern-odp-landing-page__section--one">
      <div class="d-flex flex-column">
        <div>
          <img src="/static/catalogs/augsburg/badge.svg" alt="">
        </div>
        <h1 class="by-heading-2 mt-4">Entdecke Windischeschenbach by data</h1>
      </div>
      <div>Hier finden Datenbegeisterte freie Datensätze aus Augsburg</div>
      <button class="by-btn-primary-large-light link-to-dataset">Datensätze durchsuchen</button>
    </section>

    <section class="bayern-odp-landing-page__section bayern-odp-landing-page__section--two bg-by-neutral-10">
      <div class="dataviz-mock">diagram 1</div>
      <div class="dataviz-mock">diagram 2</div>
    </section>

    <section class="bayern-odp-landing-page__section bayern-odp-landing-page__section--three">
      <div name="additional-datsets-header" class="d-flex flex-column">
        <h2 class="by-heading-2">Weitere Datensätze</h2>
        <div class="mt-4">
          <p>Eine Auswahl spannender Datensätze aus Augsburg.</p>
          <p>Auf der Suche nach mehr? Alle Datensätze anzeigen</p>
        </div>
        
      </div>
      <div name="additional-datasets-cards">
        <SuggestedDatasetCard />
      </div>
    </section>

    <section class="bayern-odp-landing-page__section bayern-odp-landing-page__section--four">
      <div class="odb-ref">
        <span>augsburg.bydata ist Teil von</span>
        <span>
          <img src="/static/bydata_logo_wordmark_medium.svg" alt="">
        </span>
        <a class="by-link-light d-flex flex-row">
          <span>Alle offenen Daten Bayerns entdecken</span>
          <img class="" src="../../assets/icon/icon-caretright.svg" />
        </a>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import SectionLandingPageBase from '@/components/landingPage/SectionLandingPageBase.vue';
import SuggestedDatasetCard from '@/components/SuggestedDatasetCard.vue';

export default defineComponent({
  name: 'BayernODPLandingPage',
  components: {
    SectionLandingPageBase,
    SuggestedDatasetCard
  }
});
</script>

<style lang="scss">
// Override Styles
.site-wrapper .content.bayern-landing-page {
  margin-top: 0 !important;
  margin-bottom: 0 !important;
}
</style>

<style scoped lang="scss">
@import 'node_modules/bootstrap/scss/functions';
@import 'node_modules/bootstrap/scss/variables';
@import 'node_modules/bootstrap/scss/mixins';
@import '../../styles/custom_theme.scss';

.bayern-odp-landing-page {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: #fff;

  &__section {
    position: relative;
    padding-left: 2rem;
    padding-right: 2rem;
    background-color: $by-neutral-5;

    &--one,
    &--two,
    &--three,
    &--four {
      padding-top: 7rem;
      padding-bottom: 7rem;
    }

    &--one {
      padding-top: 2.5rem;
      padding-bottom: 6rem;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 40px;
      align-self: stretch;
      max-width: 1280px;
    }

    &--two {
      padding-top: 2rem;
      padding-bottom: 2rem;
      align-self: stretch;
      justify-content: center;
      display: flex;
      gap: 1.5rem;
      flex-direction: column;
    }

    &--three {
      padding-top: 7rem;
      padding-bottom: 7rem;
      display: flex;
      max-width: 1280px;
      flex-direction: column;
      align-items: center;
      gap: 3rem;
      align-self: stretch;
    }

    &--four {
      padding-top: 2rem;
      padding-bottom: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: var(--Border-Radius, 8px);
      align-self: stretch;
      background: var(--Neutral-0, #FFF);
    }

    .odb-ref {
      display: flex;
      max-width: 1280px;
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
      align-self: stretch;
    }

    @include media-breakpoint-up(xl) {
      padding-left: 5rem;
      padding-right: 5rem;
    }
  }

  .dataviz-mock {
    display: grid;
    place-items: center;
    width: 296px;
    height: 360px;
    border-radius: var(--Border-Radius, 8px);
    background: #FFF;
  }
}
</style>