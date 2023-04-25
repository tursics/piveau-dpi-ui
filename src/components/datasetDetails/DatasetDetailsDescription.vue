<template>
    <div class="row mt-4 mb-4 dsd-description" data-cy="dataset-description">
      <div v-if="getDatasetDescription !== 'No description available'" class="col-12 col-lg-10 offset-lg-1 dsd-description-content" property="dc:description">
        <h2>Über diesen Datensatz</h2>
        <app-markdown-content
          v-if="$env.content.datasetDetails.description.enableMarkdownInterpretation"
          :text="truncate(getDatasetDescription, datasetDescriptionLength)"
        >
  <!--        <template #after>-->
  <!--          <small v-if="!isDatasetDescriptionExpanded && datasetDescriptionLength < getDatasetDescriptionLength" class="cursor-pointer text-nowrap" @click="toggleDatasetDescription">-->
  <!--            {{ $t('message.metadata.showMore') }}-->
  <!--          </small>-->
  <!--          <small v-else-if="isDatasetDescriptionExpanded" class="cursor-pointer text-nowrap" @click="toggleDatasetDescription">-->
  <!--            {{ $t('message.metadata.showLess') }}-->
  <!--          </small>-->
  <!--        </template>-->
        </app-markdown-content>
        <p v-else style="word-wrap:break-word;">
          <span class="mr-2">{{ truncate(getDatasetDescription, datasetDescriptionLength) | stripHtml }}</span>
  <!--        <small v-if="!isDatasetDescriptionExpanded && datasetDescriptionLength < getDatasetDescriptionLength" class="cursor-pointer text-nowrap" @click="toggleDatasetDescription">-->
  <!--          {{ $t('message.metadata.showMore') }}-->
  <!--        </small>-->
  <!--        <small v-else-if="isDatasetDescriptionExpanded" class="cursor-pointer text-nowrap" @click="toggleDatasetDescription">-->
  <!--          {{ $t('message.metadata.showLess') }}-->
  <!--        </small>-->
        </p>
        <pv-show-more
          v-if="isDatasetDescriptionExpanded || (datasetDescriptionLength < getDatasetDescriptionLength)"
          :label="isDatasetDescriptionExpanded? 'Weniger lesen' : 'Mehr lesen'"
          :upArrow="isDatasetDescriptionExpanded"
          :action="toggleDatasetDescription"
          class="row text-primary dsd-description-show-more"
        />
      </div>
      <div v-else class="col-10 offset-1 text-muted font-italic dsd-description-content">
        <p style="word-wrap:break-word;">
          {{ $t('message.catalogsAndDatasets.noDescriptionAvailable') }}
        </p>
      </div>
    </div>
  </template>

  <script>
//   import AppMarkdownContent from "@/modules/datasetDetails/AppMarkdownContent";
//   import filtersMixin from "@/modules/mixins/filters";
  import {  AppMarkdownContent, getTranslationFor, truncate } from "@piveau/piveau-hub-ui-modules";
  import {mapGetters} from "vuex";
  import filtersMixin from '../../mixins/filters.ts'

  export default {
    name: "DatasetDetailsDescription",
    components: {AppMarkdownContent},
    mixins: [filtersMixin],
    data() {
      return {
        isDatasetDescriptionExpanded: false,
        datasetDescriptionLength: 500,
        INITIAL_DATASET_DESCRIPTION_LENGTH: 500,
        MAX_DATASET_DESCRIPTION_LENGTH: 100000
      }
    },
    computed: {
      ...mapGetters('datasetDetails', [
        'getDescription',
        'getLanguages'
      ]),
      getDatasetDescription() {
        return getTranslationFor(this.getDescription, this.$route.query.locale, this.getLanguages);
      },
      getDatasetDescriptionLength() {
        return this.getDatasetDescription ? this.getDatasetDescription.length : 0;
      }
    },
    methods: {
      truncate,
      toggleDatasetDescription() {
        this.isDatasetDescriptionExpanded = !this.isDatasetDescriptionExpanded;
        if (this.datasetDescriptionLength === this.INITIAL_DATASET_DESCRIPTION_LENGTH) this.datasetDescriptionLength = this.MAX_DATASET_DESCRIPTION_LENGTH;
        else this.datasetDescriptionLength = this.INITIAL_DATASET_DESCRIPTION_LENGTH;
      }
    }
  }
  </script>

  <style scoped>
  .dsd-description {
    justify-content: center;
    background-color: #F7F7F7;

  }

  .dsd-description-content {
    padding: 50px 0;
    margin-left: 40px;
  }

  .dsd-description-content h2 {
    color: var(--bayern);
    margin-bottom: 40px;
    font-size: 20px;
    line-height: 150%;
    font-weight: 700;
  }

  .dsd-description-show-more {
    width: 100%;
    color: black !important;
    margin-top: 20px;
  }

    @media screen and (max-width: 991px){
      .dsd-description-content {
        margin-left: 0px;
        padding: 50px 25px;
      }
    }
  </style>
