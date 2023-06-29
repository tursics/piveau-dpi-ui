<template>
  <Datasets>
    <template #title>
      <span aria-hidden="true">
        <!-- Intentionally empty -->
      </span>
    </template>
    <template #content="{ loading, locale, datasets, datasetsCount }">
      <div class="row">
        <div class="col-12 col-md-3" aria-hidden="true">
          <!-- Intentionally empty -->
        </div>
        <section class="col-12 col-md-9">
          <h1 class="row col-12 page-title text-primary">{{ $t('message.header.navigation.data.datasets') }}</h1>
          <DatasetsFilters />
          <div class="datasets-found alert alert-primary mt-3 d-flex flex-row" role="status"
            :class="{ 'alert-danger': datasetsCount <= 0 && !loading }">
            <div>
              {{ loading ? $t('message.datasets.loadingMessage') : `${datasetsCount.toLocaleString('fi')}
                            ${$t('message.datasets.countMessage')}` }}
            </div>
            <div class="loading-spinner ml-3" v-if="loading"></div>
          </div>
        </section>
      </div>
      <div class="row">
        <DatasetsFacets class="col-12 col-md-3 mt-3 px-0" />
        <div class="col-12 col-md-9">
          <DatasetList v-if="!loading" as="div" v-slot="{ dataset }" :datasets="datasets" :locale="locale || 'en'">
            <PvDataInfoBox
              :key="dataset.id"
              :to="`/datasets/${dataset.id}`"
              :src="dataset.src"
              :dataset="dataset.dataset"
              :description-max-length="1000"
              :data-cy="`dataset@${dataset.id}`"
              class="mt-3"
            >
              <template #right="{ formats }">
                <small class="d-block font-weight-bold">{{ $t('message.catalogFacets.facets.formats') }}</small>
                <PvDataInfoBoxFormats :formats="formats"></PvDataInfoBoxFormats>
              </template>
              <!-- <template #footer>
                <div class="container px-0">
                  <div class="row">
                    <div class="col-12 col-md-9">
                      <PvDataInfoBoxFooter
                        class="dataset-info-box-footer"
                        :src="dataset.dataset.src"
                        :createdDate="dataset.dataset.createdDate"
                        :updatedDate="dataset.dataset.updatedDate"
                        :catalog="dataset.dataset.catalog"
                      />
                    </div>
                    <small class="d-flex justify-content-between align-items-center dataset-info-box-footer col-12 col-md-3">
                      <div class="dataset-info-box-footer-create-date d-flex flex-wrap">
                          <span class="d-inline-block font-weight-bold mr-1">Lizenz: </span>
                          {{ fullDatasetThatContainsLicenses }}
                      </div>
                    </small>
                  </div>
                </div>
              </template> -->
            </PvDataInfoBox>
          </DatasetList>
        </div>
      </div>
    </template>
  </Datasets>
</template>

<script>
import { defineComponent } from 'vue';
import { 
  Datasets,
  DatasetsFacets,
  DatasetList,
  DatasetsFilters,

  PvDataInfoBox,
  PvDataInfoBoxFooter,
  PvDataInfoBoxFormats,
} from '@piveau/piveau-hub-ui-modules'

export default defineComponent({
  components: {
    Datasets,
    DatasetsFacets,
    DatasetList,
    DatasetsFilters,
    PvDataInfoBox,
    PvDataInfoBoxFooter,
    PvDataInfoBoxFormats,
  }
})
</script>