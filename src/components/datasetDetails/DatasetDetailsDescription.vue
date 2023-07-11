<template>
  <div class="row dsd-description" data-cy="dataset-description">

    <div class="col-12 p-0 m-0" v-if="!similarDatasets || similarDatasets.length <= 0">
        <div v-if="getDatasetDescription !== 'No description available'" class="col-12 dsd-description-content" property="dc:description">
          <h5 class="m-0 font-weight-bold mb-4">Über diesen Datensatz</h5>
          <app-markdown-content
            v-if="$env.content.datasetDetails.description.enableMarkdownInterpretation"
            :text="truncate(getDatasetDescription, datasetDescriptionLength)">
          </app-markdown-content>
          <p v-else style="word-wrap:break-word;">
            <span class="mr-2">{{ truncate(getDatasetDescription, datasetDescriptionLength) | stripHtml }}</span>
          </p>
          <pv-show-more
            v-if="isDatasetDescriptionExpanded || (datasetDescriptionLength < getDatasetDescriptionLength)"
            :label="isDatasetDescriptionExpanded? 'Weniger lesen' : 'Mehr lesen'"
            :upArrow="isDatasetDescriptionExpanded"
            :action="toggleDatasetDescription"
            class="row text-primary dsd-description-show-more"
          />
        </div>
        <div v-else class="col-12 dsd-description-content">
          <h5 class="m-0 font-weight-bold mb-4">Über diesen Datensatz</h5>
          <p class="text-muted font-italic" style="word-wrap:break-word;">
            {{ $t('message.catalogsAndDatasets.noDescriptionAvailable') }}
          </p>
        </div>
    </div>

    <ol
      v-if="similarDatasets && similarDatasets.length > 0"
      class="nav nav-tabs nav-justified col-12 p-0 dataset-details-tabs"
      id="dataset-details-tabs"
      role="tablist"
      >
      <li class="nav-item" role="presentation">
        <button class="col-12 nav-link dataset-details-tab active py-3" id="about-tab" data-toggle="tab" data-target="#about-dataset" type="button" role="tab" aria-controls="about-dataset" aria-selected="true">
          <span class="m-0 font-weight-bold h5" data-alt-text="Info"><span>Über diesen Datensatz</span></span>
        </button>
      </li>
      <li v-if="similarDatasets.length > 0" class="nav-item" role="presentation">
        <button class="col-12 nav-link dataset-details-tab py-3" id="similar-tab" data-toggle="tab" data-target="#similar-datasets" type="button" role="tab" aria-controls="similar-datasets" aria-selected="false">
          <span class="m-0 font-weight-bold h5" data-alt-text="Ähnliche"><span>Ähnliche Datensätze</span></span>
        </button>
      </li>
    </ol>

    <div v-if="similarDatasets && similarDatasets.length > 0" class="tab-content col-12 p-0 m-0" id="dataset-details-tab-content">
      <div class="tab-pane fade show active" id="about-dataset" role="tabpanel" aria-labelledby="about-tab">
        <div v-if="getDatasetDescription !== 'No description available'" class="col-12 dsd-description-content" property="dc:description">
          <app-markdown-content
            v-if="$env.content.datasetDetails.description.enableMarkdownInterpretation"
            :text="truncate(getDatasetDescription, datasetDescriptionLength)">
          </app-markdown-content>
          <p v-else style="word-wrap:break-word;">
            <span class="mr-2">{{ truncate(getDatasetDescription, datasetDescriptionLength) | stripHtml }}</span>
          </p>
          <pv-show-more
            v-if="isDatasetDescriptionExpanded || (datasetDescriptionLength < getDatasetDescriptionLength)"
            :label="isDatasetDescriptionExpanded? 'Weniger lesen' : 'Mehr lesen'"
            :upArrow="isDatasetDescriptionExpanded"
            :action="toggleDatasetDescription"
            class="row text-primary dsd-description-show-more"
          />
        </div>
        <div v-else class="col-12 text-muted font-italic dsd-description-content">
          <p style="word-wrap:break-word;">
            {{ $t('message.catalogsAndDatasets.noDescriptionAvailable') }}
          </p>
        </div>
      </div>

      <div class="tab-pane fade" id="similar-datasets" role="tabpanel" aria-labelledby="similar-tab">
        <dataset-details-similar-datasets-carousel />
      </div>
    </div>
  </div>
</template>

<script>
import { AppMarkdownContent, getTranslationFor, truncate } from "@piveau/piveau-hub-ui-modules";
import { mapGetters } from "vuex";
import filtersMixin from '../../mixins/filters.ts'
import DatasetDetailsSimilarDatasetsCarousel from './DatasetDetailsSimilarDatasetsCarousel'

export default {
  name: "DatasetDetailsDescription",
  components: {
    AppMarkdownContent,
    DatasetDetailsSimilarDatasetsCarousel
  },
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
      'getLanguages',
      'getSimilarDatasets'
    ]),
    getDatasetDescription() {
      return getTranslationFor(this.getDescription, this.$route.query.locale, this.getLanguages);
    },
    getDatasetDescriptionLength() {
      return this.getDatasetDescription ? this.getDatasetDescription.length : 0;
    },
    similarDatasets() {
      return this.getSimilarDatasets;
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
  background-color: #F7F7F7;
  width: 90%;
  margin: 0 auto;
  margin-top: 6rem;
  margin-bottom: 6rem;
}

.dsd-description-content {
  padding: 50px 15px;
  margin-left: 2.5%;
}

.dsd-description-content h5 {
  color: var(--bayern);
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
  flex-direction: column;
  margin-left: auto;
  margin-right: auto;
}

.dataset-details-tab {
  border: none !important;
  color: var(--gray);
  background-color: var(--white);

  &:hover {
    border: none !important;
    color: #009fe3;
  }

  &.active {
    background-color: #F7F7F7;

    &:hover {
      color: var(--bayern);
    }
  }
}

.dataset-details-tab.active {
  background-color: #F7F7F7 !important;
  color: var(--bayern) !important;
  border: none;
}

.dataset-details-tabs .button .active{
  background-color: #F7F7F7;
}

.dataset-details-tabs-content {
  background-color: #F7F7F7;
}

@media screen and (max-width: 991px) {
  .dsd-description-content {
    margin-left: 0px;
    padding: 50px 15px;
  }

  .dsd-description {
    width: 100%;
  }

  [data-alt-text] > span {
    display: none;
  }

  [data-alt-text]::before {
    content: attr(data-alt-text);
  }
}
</style>
