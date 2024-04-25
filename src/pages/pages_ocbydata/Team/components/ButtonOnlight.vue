<template>
  <div
    :class="['button-onlight', state, className]"
  >
    <div class="button-text">{{ buttonText }}</div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "ButtonOnlight",
  props: {
    iconRight: {
      type: Boolean,
      default: false,
    },
    iconLeft: {
      type: Boolean,
      default: false,
    },
    buttonText: {
      type: String,
      default: "Button Text",
    },
    type: {
      type: String as PropType<"secondary">,
    },
    size: {
      type: String as PropType<"large">,
    },
    state: {
      type: String as PropType<"hover" | "default">,
    },
    className: {
      type: String,
      default: "",
    },
  },
});
</script>


<style scoped>
.button-onlight {
  align-items: center;
  border-radius: 24px;
  display: inline-flex;
  gap: 8px;
  overflow: hidden;
  padding: 11px 24px;
  position: relative;
}

.button-onlight .button-text {
  color: var(--neutral-100);
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
    position: relative;
  text-align: center;
  white-space: nowrap;
  width: fit-content;
}

.button-onlight.default {
  background-color: var(--blue-primaryblue-20-tertiary);
}

.button-onlight.hover {
  background-color: var(--blue-primaryblue-30);
}

</style>
