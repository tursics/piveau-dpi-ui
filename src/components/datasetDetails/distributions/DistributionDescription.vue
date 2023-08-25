<template>
    <div>
      <div v-if="distributionDescriptionIsExpanded(distribution.id)" class="distribution-description-container">
        <p class="by-copy-small-regular text-by-neutral-60">
          {{ getDistributionDescription(distribution) }}
          <span class="details-link" @click="toggleDistributionDescription(distribution.id)">
            {{ $t('message.metadata.readLess') }}
          </span>
        </p>
        <p v-if="(getDistributionFormat(distribution) == 'WMS' || getDistributionFormat(distribution) == 'WFS')"
           class="by-copy-small-regular text-by-blue-80 distribution-description-url-container">
           <img class="distribution-description-url-copy-icon"
              src="../../../assets/icon/icon-copy-simple.svg"
              alt="Copy icon"
              @click="copyURL" />
          <a class="distribution-description-url-url" :href="distribution.accessUrl[0]" target="_blank">{{ distribution.accessUrl[0] }}</a>
        </p>
      </div>
      <div v-else-if="!distributionDescriptionIsExpandable(getDistributionDescription(distribution))" class="distribution-description-container">
        <p class="by-copy-small-regular text-by-neutral-60">{{ getDistributionDescription(distribution) }}</p>
        <p v-if="(getDistributionFormat(distribution) == 'WMS' || getDistributionFormat(distribution) == 'WFS')"
           class="by-copy-small-regular text-by-blue-80 distribution-description-url-container">
           <img class="distribution-description-url-copy-icon"
              src="../../../assets/icon/icon-copy-simple.svg"
              alt="Copy icon"
              @click="copyURL" />
          <a class="distribution-description-url-url" :href="distribution.accessUrl[0]" target="_blank">{{ distribution.accessUrl[0] }}</a>
        </p>
      </div>
      <div v-else class="distribution-description-container">
        <p class="by-copy-small-regular text-by-neutral-60">
          {{ truncate(getDistributionDescription(distribution), 150) }}
          <span class="details-link" @click="toggleDistributionDescription(distribution.id)">
            {{ $t('message.metadata.readMore') }}
          </span>
        </p>
        <p v-if="(getDistributionFormat(distribution) == 'WMS' || getDistributionFormat(distribution) == 'WFS')"
           class="by-copy-small-regular text-by-blue-80 distribution-description-url-container">
           <img class="distribution-description-url-copy-icon"
              src="../../../assets/icon/icon-copy-simple.svg"
              alt="Copy icon"
              @click="copyURL" />
          <a class="distribution-description-url-url" :href="distribution.accessUrl[0]" target="_blank">{{ distribution.accessUrl[0] }}</a>
        </p>
      </div>
    </div>
  </template>

  <script>
  import { truncate} from "@piveau/piveau-hub-ui-modules";

  export default {
    name: "DistributionDescription",
    props: [
      'distribution',
      'distributions',
      'distributionDescriptionIsExpanded',
      'getDistributionDescription',
      'toggleDistributionDescription',
      'distributionDescriptionIsExpandable',
      'getDistributionFormat'
    ],
    methods: {
      truncate,
      copyURL() {
        navigator.clipboard.writeText(
          this.distribution.accessUrl[0]);
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  </style>
