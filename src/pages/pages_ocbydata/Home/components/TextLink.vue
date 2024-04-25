<template>
  <div :class="['text-link', className]">
    <a
      :class="['open-bydata-de-info', `state-${state}`, divClassName]"
      :href="href"
      rel="noopener noreferrer"
      target="_blank"
    >
      {{ text }}
    </a>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "TextLink",
  props: {
    state: {
      type: String as PropType<"hover" | "default">,
      required: true,
    },
    className: {
      type: String,
      default: "",
    },
    divClassName: {
      type: String,
      default: "",
    },
    text: {
      type: String,
      default: "open.bydata.de/info",
    },
    href: {
      type: String,
      required: true,
    },
  },
});
</script>


<style scoped>


.text-link {
  height: 26px;
  position: relative;
  width: 296px;
}

.text-link .open-bydata-de-info {
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  left: 0;
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
  position: absolute;
  top: -1px;
  width: 296px;
}

.text-link .state-default {
  color: var(--violetviolet-30);
}

.text-link .state-hover {
  color: var(--violetviolet-50);
}

</style>
