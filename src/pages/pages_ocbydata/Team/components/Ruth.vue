<template>
  <div class="ruth" :class="className">
    <img class="img" alt="Ruth" :src="ruth" :class="ruthClassName" />
    <div v-if="hasTitleAndName" class="title-and-name">
      <div class="text-wrapper">Datenverbesserin</div>
      <div class="text-wrapper-2">Ruth Neeser</div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "Ruth",
  props: {
    className: {
      type: String,
      default: "",
    },
    ruth: {
      type: String,
      default: "/static/img/ruth.svg",
    },
    hasTitleAndName: {
      type: Boolean,
      default: true,
    },
    ruthClassName: {
      type: String,
      default: "",
    },
  },
});
</script>


<style scoped>
 .ruth {
  align-items: center;
  display: inline-flex;
  gap: 16px;
  position: relative;
}

.ruth .img {
  height: 80px;
  position: relative;
  width: 70px;
}

.ruth .title-and-name {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
}

.ruth .text-wrapper {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.ruth .text-wrapper-2 {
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
