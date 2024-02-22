<template>
  <div class="text-break">
    <span class="font-weight-bold"
          :title="tooltip"
          data-toggle="tooltip"
          data-placement="top">
          {{ property }}
    </span>
    <!-- <dataset-date
      v-if="isDate"
      :date="value"
    /> -->
    <div v-if="isDate">
      {{ formattedDate }}
    </div>
    <span v-else>
      {{ value }}
    </span>
  </div>
</template>

<script>
import { DatasetDate } from "@piveau/piveau-hub-ui-modules";
export default {
  name: "PropertyValue",
  components: {DatasetDate},
  props: {
    property: String,
    value: [String, Number],
    tooltip: String,
    isDate: Boolean
  },
  computed: {
    formattedDate() {
      // Example: 30.01.2024
      return new Date(this.value).toLocaleDateString('de', { year: 'numeric', month: '2-digit', day: '2-digit' });
    }
  }
}
</script>

<style scoped>

</style>
