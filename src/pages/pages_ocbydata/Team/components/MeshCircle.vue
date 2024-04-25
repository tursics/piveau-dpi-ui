<template>
  <img
    :class="['mesh-circle', className]"
    alt="Mesh circle"
    :src="meshCircle"
  />
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "MeshCircle",
  props: {
    className: {
      type: String,
      default: "",
    },
    meshCircle: {
      type: String,
      default: "/static/img/mesh-circle.svg",
    },
  },
});
</script>


<style scoped>
.mesh-circle {
  height: 1240px;
  left: 0;
  position: absolute;
  top: 0;
  width: 1240px;
}
</style>
