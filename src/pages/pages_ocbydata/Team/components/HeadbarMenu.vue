<template>
  <div :class="['headbar-menu', className]">
    <div :class="['menu-item', `state-${state}`]">{{ menuItemText }}</div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "HeadbarMenu",
  props: {
    selected: {
      type: Boolean,
      default: false,
    },
    menuItemText: {
      type: String,
      default: "Menu Item",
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
.headbar-menu {
  align-items: flex-start;
  display: inline-flex;
  flex-direction: column;
  position: relative;
}

.headbar-menu .menu-item {
  font-family: var(--copy-copy-large-semibold-font-family);
  font-size: var(--copy-copy-large-semibold-font-size);
  font-style: var(--copy-copy-large-semibold-font-style);
  font-weight: var(--copy-copy-large-semibold-font-weight);
  letter-spacing: var(--copy-copy-large-semibold-letter-spacing);
  line-height: var(--copy-copy-large-semibold-line-height);
  position: relative;
  white-space: nowrap;
  width: fit-content;
}

.headbar-menu .state-default {
  color: var(--neutral-100);
}

.headbar-menu .state-hover {
  color: var(--blue-primaryblue-80);
}

</style>
