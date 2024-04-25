<template>
  <div
    :class="['button-onlight', type, state, size, className]"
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
      type: String as PropType<"primary" | "secondary">,
      required: true,
    },
    size: {
      type: String as PropType<"large" | "small">,
      required: true,
    },
    state: {
      type: String as PropType<"hover" | "default">,
      required: true,
    },
    className: {
      type: [String, Object, Array],
      default: "",
    },
    divClassName: {
      type: [String, Object, Array],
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
  position: relative;
}

.button-onlight .button-text {
    position: relative;
  text-align: center;
  white-space: nowrap;
  width: fit-content;
}

.button-onlight.secondary {
  padding: 11px 24px;
}

.button-onlight.primary {
  padding: 4px 16px;
}

.button-onlight.default.secondary {
  background-color: var(--blue-primaryblue-20-tertiary);
}

.button-onlight.hover.secondary {
  background-color: var(--blue-primaryblue-30);
}

.button-onlight.default.primary {
  background-color: #003f6f;
}

.button-onlight.hover.small.primary {
  background-color: var(--blue-primaryblue-80);
}

.button-onlight.primary .button-text {
  color: var(--neutral-0);
  font-family: var(--copy-copy-small-semibold-font-family);
  font-size: var(--copy-copy-small-semibold-font-size);
  font-style: var(--copy-copy-small-semibold-font-style);
  font-weight: var(--copy-copy-small-semibold-font-weight);
  letter-spacing: var(--copy-copy-small-semibold-letter-spacing);
  line-height: var(--copy-copy-small-semibold-line-height);
}

.button-onlight.secondary .button-text {
  color: var(--neutral-100);
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
}

</style>
