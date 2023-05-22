<template>
    <div class="flex-grow-1 d-flex distribution-details">
      <div class="d-flex flex-wrap w-100 distribution-details-container">
        <!-- <div class="col-sm-12 col-md-9 col-lg-7 d-flex"> -->
        <div class="col-sm-12 col-md-8">
          <div class="dsd-distribution-details-header d-flex">
            <h3 class="m-0">{{ getDistributionTitle(distribution) }}</h3>
            <distribution-format
                :distribution="distribution"
                :getDistributionFormat="getDistributionFormat"
                :distributionFormatTruncated="distributionFormatTruncated"
              />
          </div>
          <distribution-description
            :distribution="distribution"
            :distributions="distributions"
            :distributionDescriptionIsExpanded="distributionDescriptionIsExpanded"
            :getDistributionDescription="getDistributionDescription"
            :toggleDistributionDescription="toggleDistributionDescription"
            :distributionDescriptionIsExpandable="distributionDescriptionIsExpandable"
            :getDistributionFormat="getDistributionFormat"
          />
        </div>
        <div class="col-sm12 col-md-4">
          <distribution-expanded-content
          :distribution="distribution"
          :distributionIsExpanded="distributionIsExpanded"
          :showLicensingAssistant="showLicensingAssistant"
          :showLicence="showLicence"
          :filterDateFormatEU="filterDateFormatEU"
          :showArray="showArray"
          :showNumber="showNumber"
          :showObject="showObject"
          :showObjectArray="showObjectArray"
          :appendCurrentLocaleToURL="appendCurrentLocaleToURL"
        />
        <distribution-visible-content
          :distribution="distribution"
          :distributionIsExpanded="distributionIsExpanded"
          :showObject="showObject"
          :showLicence="showLicence"
          :showLicensingAssistant="showLicensingAssistant"
          :filterDateFormatEU="filterDateFormatEU"
        />
        <distribution-expand
          :distribution="distribution"
          :distributionCanShowMore="distributionCanShowMore"
          :toggleDistribution="toggleDistribution"
          :distributionIsExpanded="distributionIsExpanded"
        />
        </div>
      </div>

    </div>
  </template>

  <script>
//   import DistributionDescription
//     from "@/modules/datasetDetails/distributions/distributionDetails/DistributionDescription";
//   import DistributionExpandedContent
//     from "@/modules/datasetDetails/distributions/distributionDetails/DistributionExpandedContent";
//   import DistributionVisibleContent
//     from "@/modules/datasetDetails/distributions/distributionDetails/DistributionVisibleContent";
  import DistributionExpand from "../distributions/DistributionExpand.vue";
  import DistributionDescription from "../distributions/DistributionDescription.vue";
  import DistributionFormat from "../distributions/DistributionFormat.vue";

  import {
    // DistributionDescription,
    DistributionExpandedContent,
    DistributionVisibleContent,
    // DistributionFormat,
    } from "@piveau/piveau-hub-ui-modules";
  export default {
    name: "DistributionDetails",
    components: {
      DistributionExpand,
      DistributionVisibleContent,
      DistributionExpandedContent,
      DistributionDescription,
      DistributionFormat,
    },
    props: [
      "getDistributionTitle",
      "getDistributionFormat",
      "distributionFormatTruncated",
      "distribution",
      "distributions",
      "distributionDescriptionIsExpanded",
      "getDistributionDescription",
      "toggleDistributionDescription",
      "distributionDescriptionIsExpandable",
      "distributionIsExpanded",
      "showLicensingAssistant",
      "showLicence",
      "filterDateFormatEU",
      "showArray",
      "showNumber",
      "showObject",
      "showObjectArray",
      "appendCurrentLocaleToURL",
      "distributionCanShowMore",
      "toggleDistribution"
    ]
  }
  </script>

  <style scoped>

  .dsd-distribution-details-header h3 {
    font-size: 16px;
    font-weight: 700;
    line-height: 150%;
  }

@media screen and (min-width:992px) {
  .distribution-details-container {
    padding: 10px 0 10px 50px;
  }
}

@media screen and (max-width:991px) {
  /* .distribution-details-container {
    flex-direction: column;
  } */
}
    .dsd-distribution-details-header {
      margin-bottom: 20px;
    }
  </style>
