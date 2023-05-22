<template>
    <span class="mt-2 d-block">
      <small v-if="distributionDescriptionIsExpanded(distribution.id)">
        <p class="">
          {{ getDistributionDescription(distribution) }}
          <span class="text-primary details-link pl-2" @click="toggleDistributionDescription(distribution.id)">
            {{ $t('message.metadata.readLess') }}
          </span>
        </p>
        <p v-if="(getDistributionFormat(distribution) == 'WMS' || getDistributionFormat(distribution) == 'WFS')"><span class="font-weight-bold">URL:</span> <a :href="distribution.accessUrl[0]" target="_blank">{{ distribution.accessUrl[0] }}</a></p>
      </small>
      <small v-else-if="!distributionDescriptionIsExpandable(getDistributionDescription(distribution))">
        <p class="">{{ getDistributionDescription(distribution) }}</p>
        <p v-if="(getDistributionFormat(distribution) == 'WMS' || getDistributionFormat(distribution) == 'WFS')"><span class="font-weight-bold">URL:</span> <a :href="distribution.accessUrl[0]" target="_blank">{{ distribution.accessUrl[0] }}</a></p>
      </small>
      <small v-else>
        <p class="">
          {{ truncate(getDistributionDescription(distribution), 150) }}
          <span class="text-primary details-link pl-2" @click="toggleDistributionDescription(distribution.id)">
            {{ $t('message.metadata.readMore') }}
          </span>
        </p>
        <p v-if="(getDistributionFormat(distribution) == 'WMS' || getDistributionFormat(distribution) == 'WFS')"><span class="font-weight-bold">URL:</span> <a :href="distribution.accessUrl[0]" target="_blank">{{ distribution.accessUrl[0] }}</a></p>
      </small>
    </span>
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
      truncate
    }
  }
  </script>

  <style lang="scss" scoped>
    .details-link {
      cursor: pointer;

    &:hover {
       text-decoration: underline;
     }
    }

    small p {
        font-size: 14px;
    }
  </style>
