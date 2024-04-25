<template>
  <svg
    :class="['two-x2-4', className]"
    fill="none"
    height="9"
    viewBox="0 0 29 9"
    width="29"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path class="path" d="M14 -8L0 0L14 8M14 -8L28 0L14 8M14 -8V8" stroke="#9694FF" stroke-width="0.5" />
  </svg>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "TwoX24",
  props: {
    className: {
      type: String,
      default: "",
    },
  },
});
</script>