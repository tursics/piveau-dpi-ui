<template>
  <img class="illustration-data" :class="className" alt="Illustration data" src="/static/img/illustrationdata-1.png" />
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "IllustrationData",
  props: {
    className: {
      type: String,
      default: "",
    },
  },
});
</script>


<style scoped>
.illustration-data {
  height: 224px;
  left: 0;
  position: absolute;
  top: 0;
  width: 296px;
}
</style>
