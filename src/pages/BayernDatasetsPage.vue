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
        <DatasetList class="col-12 col-md-9" v-if="!loading" :datasets="datasets" :locale="locale || 'en'" />
      </div>
    </template>
  </Datasets>
</template>

<script>
import { defineComponent } from 'vue';
import { Datasets, DatasetsFacets, DatasetList, DatasetsFilters } from '@piveau/piveau-hub-ui-modules'

export default defineComponent({
  components: {
    Datasets,
    DatasetsFacets,
    DatasetList,
    DatasetsFilters,
  }
})
</script>