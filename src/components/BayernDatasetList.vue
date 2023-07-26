<template>
  <DatasetList v-if="!loading" id="bayern-dataset-results" as="div" v-slot="{ dataset, index }" :datasets="datasets" :locale="locale || 'en'">
    <PvDataInfoBox
      :key="dataset.id"
      :to="`/datasets/${dataset.id}`"
      :src="dataset.src"
      :dataset="dataset.dataset"
      :description-max-length="1000"
      :data-cy="`dataset@${dataset.id}`"
      class="bayern-data-info-box"
    >
      <template #header>
        <div data-cy="dataset-title" class="dataset-info-box-header bayern-data-info-box__header">
          <h2 class="card-title">{{ dataset.dataset.title }}</h2>
        </div>
      </template>

      <template #right="{ formats }">
        <small class="d-block font-weight-bold">{{ $t('message.catalogFacets.facets.formats') }}</small>
        <PvDataInfoBoxFormats :formats="formats"></PvDataInfoBoxFormats>
      </template>

      <template #footer>
        <div class="w-100 dataset-info-box-footer bayern-data-info-box__footer">
          <div class="px-2 w-100"><div class="bayern-data-info-box__footer-caption">{{ messages.updated }}</div><div class="bayern-data-info-box__footer-data-value">{{ footerData[index].updated || '—' }}</div></div>
          <div class="px-2 w-100"><div class="bayern-data-info-box__footer-caption">{{ messages.category }}</div><div class="bayern-data-info-box__footer-data-value">{{ footerData[index].category || '—' }}</div></div>
          <div class="px-2 w-100"><div class="bayern-data-info-box__footer-caption">{{ messages.creator }}</div><div class="bayern-data-info-box__footer-data-value">{{ footerData[index].creator || '—' }}</div></div>
          <div class="px-2 w-100"><div class="bayern-data-info-box__footer-caption">{{ messages.license }}</div><div class="bayern-data-info-box__footer-data-value">{{ footerData[index].license || '—' }}</div></div>
        </div>
      </template>
    </PvDataInfoBox>
  </DatasetList>
</template>

<script>
import { defineComponent } from 'vue';
import { 
  DatasetList,
  PvDataInfoBox,
  PvDataInfoBoxFormats,
} from '@piveau/piveau-hub-ui-modules'

export default defineComponent({
  props: ['loading', 'datasets', 'locale', 'messages'],
  components: {
    DatasetList,
    PvDataInfoBox,
    PvDataInfoBoxFormats,
  },
  computed: {
    footerData() {
      return this.datasets.map(dataset => {
        return {
          updated: new Date(dataset?.modificationDate).toLocaleDateString('de', { year: 'numeric', month: '2-digit', day: '2-digit' }) || undefined,
          category: dataset?.categories?.[0]?.label?.de || undefined,
          creator: dataset?.publisher?.name || undefined,
          license: dataset?.distributions?.[0]?.licence?.label || undefined,
        }
      })
    }
  },
})
</script>

<style lang="scss">
@import "bootstrap/scss/functions";
@import "../styles/custom_theme.scss";

#bayern-dataset-results {
  display: flex;
  flex-direction: column;

  .bayern-data-info-box:not(:first-child) {
    // height: 402px;
    min-height: 402px;
    // max-height: 402px;
    padding-top: 4rem;
  }

  .bayern-data-info-box {
    margin: 0;
    // height: calc(408px - 4rem);
    min-height: calc(408px - 4rem);
    overflow-y: auto;
    padding-bottom: 4rem;
    // max-height: calc(402px - 4rem);

    &__header {
      .card-title {
        font-size: 1.5rem;
        font-style: normal;
        font-weight: 700;
        line-height: 2.25rem;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
        overflow: hidden;
        // text-overflow: ellipsis;
      }
      padding-top: 0;
      padding-bottom: 0;
      margin-bottom: 2.5rem;
    }

    &__footer {
      // margin-top: 1rem;
      // margin-bottom: 4rem;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      margin-top: 0;
      margin-bottom: 0;
      padding-top: 0;
      padding-bottom: 0;
      font-size: .75rem;
      line-height: 1rem;
    }

    &__footer-data-value {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    &:hover {
      box-shadow: none!important;
      .bayern-data-info-box__header h2 {
        color: $byte!important;
      }
    }

    .dataset-info-box-body {
      padding-top: 0;
      padding-bottom: 1rem;
      color: $by-neutral-60;
      line-height: 1.5rem;
      font-weight: 400;
      min-height: auto;
      font-size: 0.9375rem;
    }

    .dataset-info-box-description {
      -webkit-line-clamp: 5;
    }

    .pv-badge {
      padding: .25rem 1rem;
      margin: .25rem;
      border-radius: 1.5rem;
      line-height: 1.25rem;
    }

    .flex-even {
      flex: 1 1 0;
    }
  }
}
</style>
