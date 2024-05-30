<template>
    <div class="bayern-odp-landing-page p-0">
      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--one position-relative">
        <div class="bayern-odp-landing-page__section bayern-odp-landing-page__section--one">
          <h2 class="by-heading-2 text-by-blue-100">[Kommunename] - [Headline für diesen Auftritt]</h2>
        </div>
      </section>

      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--two position-relative">
        <div class="bayern-odp-landing-page__section bayern-odp-landing-page__section--two">
          <div class="mt-4">
            <img class="hero-img" src="/static/catalogs/augsburg/hero.png" alt="">
          </div>
          <div class="mt-4">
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
                <p class="font-weight-bold">Stadt Ingolstadt - Amt für Informations- und Datenverarbeitung</p>
                <p>
                    <div>Hindenburgstraße 17</div>
                    <div>85057 Ingolstadt</div>
                    <div>edv@ingolstadt.de</div>
                </p>
                <p>https://www.Ingolstadt.de/Service/Weitere-Themen/Open-Data/</p>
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
  import { computed, defineComponent, getCurrentInstance, type ComputedRef } from 'vue';
  import * as z from 'zod';
  import { useRoute } from 'vue-router/composables';
  import SectionLandingPageBase from '@/components/landingPage/SectionLandingPageBase.vue';
  import SuggestedDatasetCard from '@/components/SuggestedDatasetCard.vue';
  import PhCaretRight from '~icons/ph/caret-right';
  import PhArrowRight from '~icons/ph/arrow-right';
  import TestEchart from '@/components/TestEchart.vue'
  import { useSafeAxiosFetch } from '@/composables/landingPageQueries';
  import { getSubdomainCatalogIdFromUrl } from '@/utils/utils';
  
  export default defineComponent({
    name: 'BayernODPLandingPage',
    components: {
      SectionLandingPageBase,
      SuggestedDatasetCard,
      PhCaretRight,
      PhArrowRight,
      TestEchart,
    },
    setup() {
      const catalogId = useRoute()?.params?.ctlg_id || getSubdomainCatalogIdFromUrl(window.location.href) ||  '';
      console.log('catalogId', catalogId);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const env = (getCurrentInstance()?.proxy.$root as any).$env;
      if (!env) {
        throw new Error('[LandingPage] $env not found');
      }
  
      const baseUrl = env?.api?.baseUrl;
      if (!baseUrl) {
        throw new Error('[LandingPage] $env.api.baseUrl not found');
      }
  
      const maybeTrailingSlash = baseUrl.endsWith('/') ? '' : '/';
  
      const params = {
        q: '',
        filter: 'dataset',
        limit: '3',
        page: '0',
        sort: 'relevance+desc,+modified+desc,+title.de+asc',
        facetOperator: 'AND',
        facetGroupOperator: 'AND',
        dataServices: 'false',
        includes: 'id,title.de,description.de,languages,modified,issued,catalog.id,catalog.title,catalog.country.id,distributions.id,distributions.format.label,distributions.format.id,distributions.license,categories.label,publisher',
        facets: JSON.stringify({
          superCatalog: [catalogId],
        }),
      }
      const encodedParams = new URLSearchParams(params).toString();
      console.log('encodedParams', encodedParams)
  
      const { data: datasets } = useSafeAxiosFetch(z.any(), `${baseUrl}${maybeTrailingSlash}/search?${encodedParams}`);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const interestingDatasetsFallback: ComputedRef<{
        id: string;
        title: string;
        description: string;
        formats: string[];
      }[]> = computed(() => datasets?.value?.result?.results.map((ds: any) => {
        return {
          id: ds.id || '',
          title: ds.title?.de || '',
          description: ds.description?.de || '',
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formats: [...new Set(ds.distributions?.map((dist: any) => dist?.format?.label || null).filter(Boolean)),]
        }
      }));
  
      return {
        catalogId,
        datasets,
        interestingDatasetsFallback,
      }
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
  