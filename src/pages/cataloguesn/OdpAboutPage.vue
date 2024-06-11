<template>
    <div class="bayern-odp-landing-page p-0">
      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--one position-relative">
        <div class="bayern-odp-landing-page__section bayern-odp-landing-page__section--one">
          <h2 class="by-heading-2 text-by-blue-100">{{ pageTitle }}</h2>
        </div>
      </section>

      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--two position-relative">
        <div class="bayern-odp-landing-page__section bayern-odp-landing-page__section--two">
          <div class="mt-4">
            <img class="hero-img" :src="imageUrl" alt="">
          </div>
          <div class="mt-4">
            <AppMarkdownContent :text="description" />
            Die Stadt Ingolstadt ist eine wirtschaftsstarke und wachsende Großstadt im Herzen Bayerns. Die über 142.000 Einwohnerinnen und Einwohner der kreisfreien Stadt genießen die gute Schienen- und Straßenverkehrsinfrastruktur sowie das vielfältige kulturelle Angebot. Als starker Hochschul- und Wissenschaftsstandort mit der Technischen Hochschule Ingolstadt und der Katholischen Universität Eichstätt-Ingolstadt wird Forschung und Innovation am Standort großgeschrieben. Davon profitiert auch die Wirtschaft.
          </div>
        </div>
      </section>


      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--three">
        <div class="bayern-odp-landing-page__section bayern-odp-landing-page__section--three">
          <div name="additional-datsets-header" class="d-flex flex-column">
            <h2 class="by-heading-2 text-by-blue-100">Kontaktieren Sie uns!</h2>
            <div class="mt-5 font-weight-bold h5">
              <div>Fragen zu dieser open-bydata-Präsenz?</div>
              <div>Interesse an weiteren Daten aus [Kommune]?</div>
            </div>
            <div class="mt-3">
                <p class="font-weight-bold">{{ contact.name }}</p>
                <p>
                    {{ contact.address.street }}<br/>
                    {{ contact.address.postalCode }} {{ contact.address.locality }}<br/>
                    {{ contact.address.email }}<br/>
                </p>
                <p><a :href="contact.homepage">{{ contact.homepage }}</a></p>
            </div>
          </div>
        </div>
      </section>

      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--four">
      <div class="bayern-odp-landing-page__section bayern-odp-landing-page__section--four">
        <div class="odb-ref">
          <span>[Kommune].bydata ist Teil von</span>
          <span>
            <img src="/static/bydata_logo_wordmark_medium.svg" alt="">
          </span>
          <a class="by-link-light d-flex flex-row">
            <span>Alle offenen Daten Bayerns entdecken</span>
            <PhArrowRight class="ml-2" />
          </a>
        </div>
      </div>
    </section>
    </div>
  </template>

<script lang="ts">
  import { computed, defineComponent, inject, reactive } from 'vue';
  import { AppMarkdownContent } from '@piveau/piveau-hub-ui-modules'
  import PhCaretRight from '~icons/ph/caret-right';
  import PhArrowRight from '~icons/ph/arrow-right';

  export default defineComponent({
    name: 'OdpAboutPage',
    components: {
      PhCaretRight,
      PhArrowRight,
    },
    setup() {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const injectedPresenceData = inject('presenceData') as any
      if (!injectedPresenceData) {
        throw new Error('[OdpAboutPage] presenceData not provided. Make sure to wrap the component in a <PresencePage> component')
      }

      const {
      isReady,
      catalogId,
      catalog,
      interestingDatasets,
    } = injectedPresenceData

    const pageTitle = computed(() => `${catalog?.value?.result?.publisher?.name || catalog?.value?.result?.title?.de || catalogId}`)
    const imageUrl = computed(() => catalog?.value?.result?.catalogueProfile?.[0] || undefined)
    const description = computed(() => catalog?.value?.result?.description?.de || catalog?.value?.result?.description?.en || undefined)
    const contact = computed(() => ({
      name: pageTitle.value,
      address: {
        street: catalog?.value?.result?.publisher?.address?.street || undefined,
        postalCode: catalog?.value?.result?.publisher?.address?.postalCode || undefined,
        locality: catalog?.value?.result?.publisher?.address?.locality || undefined,
        email: catalog?.value?.result?.publisher?.email || undefined,
      },
      homepage: catalog?.value?.result?.publisher?.homepage || undefined,
    }))

    return {
      isReady,
      catalogId,
      catalog,
      interestingDatasets,
      pageTitle,
      imageUrl,
      description,
      contact,
    }
  },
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

  &__section-container {
    width: 100%;
    display: grid;
    place-items: center;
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
    }

    &--two {
      padding-top: 2rem;
      padding-bottom: 2rem;
    }

    &--three {
      padding-top: 7rem;
      padding-bottom: 7rem;
      background-color: $by-neutral-10;
    }

    &--four {
      padding-top: 2rem;
      padding-bottom: 2rem;
      background-color: $by-neutral-0;
    }
  }

  &__section {
    position: relative;
    background-color: $by-neutral-5;
    width: 100%;
    max-width: 1280px;

    &--one {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 20px;
      align-self: stretch;
      max-width: 1280px;
    }

    &--two {
      gap: 50px;
      max-width: 600px;

      @include media-breakpoint-up(sm) {
        flex-direction: row;
        justify-content: start;
      }

      img {
        max-width:100%;
        height: auto;
      }
    }

    &--three {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 3rem;
      align-self: stretch;
      max-width: 600px;
      background-color: $by-neutral-10;
    }

    &--four {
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
  }
}
</style>
