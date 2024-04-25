<template>
  <div :class="['mitarbyterin', className]">
    <img :class="['vector', vectorClassName]" alt="Vector" :src="vector" />
    <div v-if="hasTitleAndName" class="title-and-name-3">
      <div class="text-wrapper-5">Datenbefreierin</div>
      <div class="text-wrapper-6">Mitarbyterin</div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "Mitarbyterin",
  props: {
    className: {
      type: String,
      default: "",
    },
    hasTitleAndName: {
      type: Boolean,
      default: true,
    },
    vectorClassName: {
      type: String,
      default: "",
    },
    vector: {
      type: String,
      default: "/static/img/vector-57.png",
    },
  },
});
</script>


<style scoped>
 .mitarbyterin {
  align-items: center;
  display: inline-flex;
  gap: 16px;
  position: relative;
}

.mitarbyterin .vector {
  height: 80px;
  position: relative;
  width: 70px;
}

.mitarbyterin .title-and-name-3 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
}

.mitarbyterin .text-wrapper-5 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.mitarbyterin .text-wrapper-6 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
  position: relative;
}

</style>
