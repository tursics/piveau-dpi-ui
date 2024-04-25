<template>
  <svg
    :class="['oc-logo-colour', className]"
    fill="none"
    height="48"
    viewBox="0 0 48 48"
    width="48"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path class="path" d="M3 12V36L6 34.259V13.741L21 5.16954V25.741L24 24V0L3 12Z" fill="#003F6F" />
    <path
      class="path"
      d="M3 36L24 48L45 36L24 24L21 25.741L38.9533 36L24 44.5447L6 34.259L3 36Z"
      fill="#009FE3"
    />
  </svg>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "OcLogoColour",
  props: {
    className: {
      type: String,
      default: "",
    },
  },
});
</script>


<style scoped>


</style>
