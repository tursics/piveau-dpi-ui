<template>
    <div class="d-flex align-items-center dsd-header-catalogue">
      <div>
        <!-- <img v-if="showCountryFlag(getCountry)" class="mr-2 border border-dark flag" :class="{ 'io': getCountry.id === 'io' }" :src="getCountryFlagImg(getCountry.id)" alt="Catalog Flag"> -->
        <app-link
          :to="getCatalogLink(getCatalog)"
          :title="$t('message.tooltip.datasetDetails.catalogue')"
          data-toggle="tooltip"
          data-placement="top">
          {{ getTranslationFor(getCatalog.title, $route.query.locale, getLanguages) }}
        </app-link>
      </div>
    </div>
  </template>
  
  <script>
  import {has, isNil} from "lodash";
  import {AppLink, getTranslationFor, getCountryFlagImg} from "@piveau/piveau-hub-ui-modules";
  import {mapGetters} from "vuex";
//   import AppLink from "@/modules/widgets/AppLink";
  
  export default {
    name: "DatasetDetailsHeaderCatalogue",
    components: {AppLink},
    computed: {
      ...mapGetters('datasetDetails', [
        'getCatalog',
        'getTitle',
        'getCountry',
        'getLanguages'
      ]),
    },
    methods: {
      getTranslationFor,
      getCountryFlagImg,
      showCountryFlag(country) {
        return has(country, 'id') && !isNil(country.id);
      },
      getCatalogLink(catalog) {
        return `/datasets?catalog=${catalog.id}&showcatalogdetails=true&locale=${this.$route.query.locale}`;
      },
    }
  }
  </script>
  
  <style scoped lang="scss">
  .flag {
    max-width: 30px;
    max-height: 19px;
  }
  </style>
  