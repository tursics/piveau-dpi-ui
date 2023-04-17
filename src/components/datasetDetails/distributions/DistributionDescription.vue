<template>
    <span class="mt-2 d-block">
      <small v-if="distributionDescriptionIsExpanded(distribution.id)">
        <p class="">
          {{ getDistributionDescription(distribution) }}
          <span class="text-primary details-link pl-2" @click="toggleDistributionDescription(distribution.id)">
            {{ $t('message.metadata.readLess') }}
          </span>
        </p>
      </small>
      <small v-else-if="!distributionDescriptionIsExpandable(getDistributionDescription(distribution))">
        <p class="">{{ getDistributionDescription(distribution) }}</p>
      </small>
      <small v-else>
        <p class="">
          {{ truncate(getDistributionDescription(distribution), 150) }}
          <span class="text-primary details-link pl-2" @click="toggleDistributionDescription(distribution.id)">
            {{ $t('message.metadata.readMore') }}
          </span>
        </p>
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
      'distributionDescriptionIsExpandable'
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
  