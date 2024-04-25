<template>
  <svg
    :class="['bydata-logo-blue-1', className]"
    fill="none"
    height="48"
    viewBox="0 0 48 48"
    width="48"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path class="path" d="M3 36L24 48V24L3 12V36Z" fill="#003F6F" />
    <path class="path" d="M24 24V0L3 12L24 24Z" fill="#009FE3" />
    <path class="path" d="M24 48L45 36L24 24V48Z" fill="#AEDFF8" />
  </svg>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "BydataLogoBlue1",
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
