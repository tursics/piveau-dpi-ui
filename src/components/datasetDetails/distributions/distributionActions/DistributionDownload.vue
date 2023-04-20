<template>
  <div class="position-relative d-inline-block ml-1 mb-1">
<div>
    <button class="primary-button d-flex justify-content-between btn btn-sm btn-primary p-0 pl-2 w-100 rounded-lg btn-color dropdown-button"
            type="button"
        v-if="showAccessUrls(distribution)">
      <app-link class="text-decoration-none d-flex justify-content-between w-100 text-white"
                :to="replaceHttp(distribution.accessUrl[0])"
                target="_blank"
                rel="dcat:distribution noopener"
                @after-click="$emit('trackGoto')">
        {{  $t('message.datasetDetails.download') }}&nbsp;&nbsp;&nbsp;
      </app-link>
      <!-- <i class="material-icons help-icon ml-3" data-toggle="tooltip" data-placement="bottom" :title="$t('message.datasetDetails.accessURLTooltip')">help_outline</i> -->
    </button>

  </div>
  </div>
</template>

<script>
// import DistributionDropdownDownload from "@/modules/datasetDetails/distributions/distributionActions/DistributionDropdownDownload";
// import DistributionDownloadAs from "@/modules/datasetDetails/distributions/distributionActions/DistributionDownloadAs";
// import AppLink from "@/modules/widgets/AppLink";
import {
  AppLink,
  // DistributionDownloadAs,
  // DistributionDropdownDownload
} from "@piveau/piveau-hub-ui-modules"

import DistributionDownloadAs from "./DistributionDownloadAs.vue"
import DistributionDropdownDownload from "./DistributionDropdownDownload.vue"

export default {
  name: "DistributionDownload",
  props: [
    "getDownloadUrl",
    "showAccessUrls",
    "isOnlyOneUrl",
    "trackGoto",
    "replaceHttp",
    "getDistributionFormat",
    "distribution"
  ],
  components: {
    DistributionDropdownDownload,
    DistributionDownloadAs,
    AppLink
  },
  methods: {
    setClipboard(value) {
      const input = document.createElement('INPUT');
      // input.style = "position: absolute; left: -1000px; top: -1000px";
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    },
  }
}
</script>

<style scoped lang="scss">
  /*** MATERIAL ICONS ***/
  %modal-icon {
    font-size: 18px;
    cursor: default;
  }

  .help-icon {
    @extend %modal-icon;
  }

  .copy-text {
    cursor: pointer;
  }
  .primary-button:hover {
    background-color: #ffffff;
    border-color: #196fd2;
  }

</style>
