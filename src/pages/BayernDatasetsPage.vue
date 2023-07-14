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
        <section class="col-12 col-md-9">
          <h1 class="row col-12 mb-5 page-title text-primary">{{ $t('message.header.navigation.data.datasets') }}</h1>
          <DatasetsFilters>
            <template #search-bar="{ query, bind, on, searchFn }">
              <form class="input-group" @submit="searchFn(query)">
                <div class="input-group-prepend"><span class="input-group-text bg-transparent"><i class="material-icons align-bottom">search</i></span></div>
                <input
                  v-bind="bind"
                  @input="on.input($event.target.value || '')"
                  class="form-control border-left-0"
                  type="search"
                  :aria-label="($t('message.datasets.searchBar.placeholder'))"
                  :placeholder="($t('message.datasets.searchBar.placeholder'))"
                >
                <div class="input-group-append ml-2">
                  <button type="submit" class="btn btn-sm rounded-lg btn-primary d-flex align-items-center ds-input" @click="searchFn(query)">
                    Suchen
                  </button>
                </div>
              </form>
            </template>
            <template #filters-tabs>
              <div class="d-flex mt-3 align-items-end justify-content-between">
                <div class="text-neutral-content search-results-count-message mb-1 p-2">
                  {{ loading ? $t('message.datasets.loadingMessage') : `${datasetsCount.toLocaleString('fi')}
                                ${$t('message.datasets.countMessage')}` }}
                  </div>
                <DatasetsFiltersTabs :use-sort="true" :use-catalogs="false" :locale="$route.query.locale" />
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
            <SelectedFacetsOverview v-if="facets" :selected-facets="facets" :available-facets="getAvailableFacets"></SelectedFacetsOverview>
          </div>
        </section>
      </div>

      <div class="row">
        <DatasetsFacets class="col-12 col-md-3 mt-3 px-0" />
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
  computed: {
    datasetResultMessages() {
      return {
        updated: this.$t('message.metadata.updated'),
        category: this.$t('message.dataupload.datasets.subject.label'),
        creator: this.$t('message.metadata.creator'),
        license: this.$t('message.metadata.license'),
      };
    }
  }
})
</script>

<style lang="scss">

#bayern-datasets-page {
  .text-neutral-content {
    font-size: .9375rem;
    color: #687178;
    font-style: normal;
    font-weight: 400;
    line-height: 1.3125rem;
  }
}


</style>