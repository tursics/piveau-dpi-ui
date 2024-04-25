<template>
  <div :class="['ruth', className]">
    <img class="img-2" alt="Ruth" :src="ruth" />
    <div v-if="hasTitleAndName" class="title-and-name-2">
      <div class="text-wrapper-4">Datenverbesserin</div>
      <div class="text-wrapper-5">Ruth Neeser</div>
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

.ruth .img-2 {
  height: 80px;
  position: relative;
  width: 70px;
}

.ruth .title-and-name-2 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
}

.ruth .text-wrapper-4 {
    color: var(--neutral-10);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
}

.ruth .text-wrapper-5 {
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
