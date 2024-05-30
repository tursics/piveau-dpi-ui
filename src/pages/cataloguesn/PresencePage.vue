<template>
    <div class="bayern-odp-landing-page p-0">
      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--one position-relative">
        <h2>[Kommunename] - Entdecke Windischeschenbach by data</h2>
        <div class="mt-4">
            <img class="hero-img" src="/static/catalogs/augsburg/hero.png" alt="" height="300">
        </div>
        <div class="mt-4">
            <p>
                Lorem ipsum semper habeo duo, ut vis. Aliquyam eu splendide. Ut mei eteu nec antiopam corpora. Kasd pretium cetero qui arcu. Assentior ei his usu invidunt kasd justo justo. Semper Ne eleifend Per ut Eam graeci tincidunt. Impedit temporibus duo et et facilisis insolens, consequat cursus partiendo ullamcorper. Vulputate facilisi Donec Aliquam labore inimicus voluptua. Penatibus sea Vel amet. His ius audire In mea Repudiandae nullam sed assentior. Takimata eos At odio consequat iusto imperdiet Dicunt, abhorreant adipisci. Officiis rhoncus leo dicta vitae, clita elementum mauris definiebas. Consetetur te inimicus nec mus. Lorem Usu Duo Aenean corrumpit aliquyam est eum. Ligula ipsum nam luctus eruditi sea ea sit vivendum, dolor cu nihil Qui deleniti Donec Nullam. Takimata Maecenas consetetur incorrupte Aenean eirmod senserit eos. Amet, ocurreret et pro atomorum et rebum. Pro quis ut nec meis brute nunc.   
                Lorem cum nihil platea tincidunt sed eleifend et imperdiet sitsem. Tempor usu et tesea Sed ligula id, persequeris ei. Sem at vero disputando ultricies labore no. Incorrupte ut et affert vitae, Lorem doctus, ne dolore elit. Est ius mucius et, oblique est ut Lorem no. Dolor consequat forensibus torquatos singulis mea soluta ut tamquam clita. Stet magna imperdiet ceteros et eum dolor eu cum. Sed pellentesque eros saperet te takimata eu est.   
                Condimentum intellegat ante ut et tempor everti laoreet. Cum eu, ut Minim eget consequat Aenean rebum. Adipiscing vitae, eget ullum Lorem eu quis sit enim. Scriptorem ipsum vivendo vero in Et eligendi quaerendum ipsum rebum lorem. Corrumpit dolor facete legimus Sed temea Ea cu solet regione reformidans leo Dolorem scripserit et, dapibus dolores quot Te Etiam quam Eros.   
                Has quam iudico duo ut, perfecto Mei libero eos ex aeterno et voluptua dicam pri prodesset oratio. His vero voluptua Cum ad. Amet eget Mea
            </p>
        </div>
      </section>
  

      <section class="bayern-odp-landing-page__section-container bayern-odp-landing-page__section-container--two">
        <div class="bayern-odp-landing-page__section bayern-odp-landing-page__section--two">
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
  
      &--one {
        padding-top: 2.5rem;
        padding-bottom: 6rem;
      }
  
      &--two {
        padding-top: 2rem;
        padding-bottom: 2rem;
        background-color: $by-neutral-10;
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
        gap: 40px;
        align-self: stretch;
        max-width: 1280px;
      }
  
      &--two {
        align-self: stretch;
        background-color: $by-neutral-10;
        justify-content: center;
        align-items: center;
        display: flex;
        gap: 1.5rem;
        flex-direction: column;
  
        @include media-breakpoint-up(sm) {
          flex-direction: row;
          justify-content: start;
        }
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
  