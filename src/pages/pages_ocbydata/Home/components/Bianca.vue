<template>
  <div :class="['bianca', className]">
    <img class="img" alt="Bianca" :src="bianca" />
    <div v-if="hasTitleAndName" class="title-and-name">
      <div class="text-wrapper">Datenvernetzerin</div>
      <div class="div">Bianca Sammer</div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "Bianca",
  props: {
    className: {
      type: String,
      default: "",
    },
    bianca: {
      type: String,
      default: "/static/img/bianca.svg",
    },
    hasTitleAndName: {
      type: Boolean,
      default: true,
    },
  },
});
</script>


<style scoped>


 .bianca {
  align-items: center;
  display: inline-flex;
  gap: 16px;
  position: relative;
}

.bianca .img {
  height: 80px;
  position: relative;
  width: 70px;
}

.bianca .title-and-name {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
}

.bianca .text-wrapper {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.bianca .div {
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
