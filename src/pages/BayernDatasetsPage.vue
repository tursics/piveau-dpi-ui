<template>
  <Datasets id="bayern-datasets-page">
    <template #title>
      <span aria-hidden="true">
        <!-- Intentionally empty -->
      </span>
    </template>
    <template #content="{ loading, locale, datasets, datasetsCount, facets, getAvailableFacets }">
      <div class="row">
        <div class="col-12 col-md-3" aria-hidden="true">
          <!-- Intentionally empty -->
        </div>
        <section class="col-12 col-md-9 mb-0">
          <h1 class="row page-title col-12 by-heading-2 text-secondary">{{ $t('message.header.navigation.data.datasets') }}</h1>
          <DatasetsFilters>
            <template #search-bar="{ query, bind, on, searchFn }">
              <form class="input-group" @submit="searchFn(query)">
                <div class="input-group-prepend"><span class="input-group-text bg-transparent"><i class="material-icons align-bottom">search</i></span></div>
                <input
                  v-bind="bind"
                  @input="on.input($event.target.value || '')"
                  class="search-field form-control border-left-0"
                  type="search"
                  :aria-label="($t('message.datasets.searchBar.placeholder'))"
                  :placeholder="($t('message.datasets.searchBar.placeholder'))"
                >
                <div class="input-group-append ml-2">
                  <button type="submit" class="btn search-button btn-secondary by-copy-large-bold d-flex align-items-center ds-input" @click="searchFn(query)">
                    Suchen
                  </button>
                </div>
              </form>
            </template>
            <template #filters-tabs>
              <div class="container-fluid p-0 mx-0 mx-md-auto w-100 w-md-auto sort-buttons d-flex align-items-end justify-content-between">
                <div class="row m-0 d-flex align-items-center w-100">
                  <div class="col-12 col-md order-md-1 order-2 mb-4 mb-md-0 px-0 px-md-auto">
                    <div class="d-flex align-items-center justify-content-between text-neutral-content by-copy-small-bold search-results-count-message pt-0 pt-md-2 px-0 px-md-2">
                      {{ loading ? $t('message.datasets.loadingMessage') : `${datasetsCount.toLocaleString('fi')}
                                    ${$t('message.datasets.countMessage')}` }}
                      <button
                        class="btn search-button btn-by-blue-20 by-copy-large-bold d-flex align-items-center ds-input d-md-none"
                        @click="isFacetsSidebarVisible = !isFacetsSidebarVisible"
                        >
                        Filter
                      </button>
                    </div>
                  </div>
                  <div class="col-12 col-md order-md-2 order-1 px-0 px-md-auto">
                    <DatasetsFiltersTabs :use-sort="true" :use-catalogs="false" :locale="$route.query.locale" />
                  </div>
                </div>

              </div>
            </template>

          </DatasetsFilters>
          <!-- <div class="datasets-found alert alert-primary mt-3 d-flex flex-row" role="status"
            :class="{ 'alert-danger': datasetsCount <= 0 && !loading }">
            <div>
              {{ loading ? $t('message.datasets.loadingMessage') : `${datasetsCount.toLocaleString('fi')}
                            ${$t('message.datasets.countMessage')}` }}
            </div>
            <div class="loading-spinner ml-3" v-if="loading"></div>
          </div> -->
          <div>
            <SelectedFacetsOverview v-if="facets" :selected-facets="facets" :available-facets="getAvailableFacets">
              <template #default="{ index, facet, facetId, findFacetTitle, removeSelectedFacet }">
                <button
                  :key="index"
                  class="by-chip by-chip-interactive by-chip-interactive--cross mx-1"
                  @click="removeSelectedFacet(facet.field, facetId)"
                >
                  {{ findFacetTitle(facet.field, facetId) }}
                </button>
              </template>
            </SelectedFacetsOverview>
          </div>
        </section>
      </div>

      <div class="row">
        <DatasetsFacets
          class="bayern-facets bayern-facets--desktop col-12 col-md-3 mt-3 mt-md-0 px-0 d-none d-md-block"
        />
        <DatasetsFacets
          class="bayern-facets bayern-facets--mobile col-12 col-md-3 mt-3 px-0 d-md-none"
          v-show="isFacetsSidebarVisible"
        />
        <div class="col-12 col-md-9">
          <BayernDatasetList
            :loading="loading"
            :datasets="datasets"
            :locale="locale"
            :messages="datasetResultMessages"
          />
        </div>
      </div>
    </template>
  </Datasets>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import {
  Datasets,
  DatasetsFacets,
  DatasetList,
  DatasetsFilters,

  PvDataInfoBox,
  PvDataInfoBoxFooter,
  PvDataInfoBoxFormats,

  SelectedFacetsOverview,
  DatasetsFiltersTabs,
} from '@piveau/piveau-hub-ui-modules'

import BayernDatasetList from '@/components/BayernDatasetList.vue';

export default defineComponent({
  components: {
    Datasets,
    DatasetsFacets,
    DatasetList,
    DatasetsFilters,
    PvDataInfoBox,
    PvDataInfoBoxFooter,
    PvDataInfoBoxFormats,
    SelectedFacetsOverview,
    DatasetsFiltersTabs,
    BayernDatasetList,
  },
  data() {
    return {
      isFacetsSidebarVisible: false,
    };
  },
  computed: {
    datasetResultMessages() {
      return {
        updated: this.$t('message.metadata.updated'),
        category: this.$t('message.dataupload.datasets.subject.label'),
        creator: 'Bereitsteller',
        license: this.$t('message.metadata.license'),
      };
    }
  }
})
</script>

<style lang="scss" scoped>

#bayern-datasets-page {
  .text-neutral-content {
    font-size: .9375rem;
    color: #687178;
    font-style: normal;
    font-weight: 400;
    line-height: 1.3125rem;
  }
}

.datasets-container {
  margin-top: 0 !important;
}

.page-title {
  margin-top: calc(7rem - 45px);
}

.input-group {
  margin-top: 5rem;
}

.sort-buttons {
  flex-wrap: wrap-reverse;
  align-items: center !important;
}

.sort-buttons #datasets-filters-tab {
  margin-top: 1.5rem !important;
  margin-bottom: 1.5rem !important;
  margin-left: auto;
  border-bottom: 0;
}

.search-field {
  height: auto;
}

.search-field.border-left-0 {
  border-top-left-radius: 0 !important;
  border-bottom-left-radius: 0 !important;
}

.search-button.by-copy-large-bold {
  padding: 0.6875rem 1.5rem;
  border-radius: 1.5rem !important;
}

@media screen and (min-width: 768px) {
  .input-group {
    margin-top: 3rem;
  }

  .sort-buttons {
    margin-top: 7rem;
    flex-wrap: nowrap;
  }

  .sort-buttons #datasets-filters-tab {
    margin-top: 0;
    margin-bottom: 0;
  }
}

@media screen and (min-width: 1200px) {
  .page-title {
    margin-bottom: 3rem;
  }

  .input-group {
    padding-right: 33%;
  }
}

</style>
