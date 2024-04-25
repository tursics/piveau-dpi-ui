<template>
  <div :class="['header', className]">
    <div class="frame">
      <img
        class="bydata-logo-wordmark"
        :class="bydataLogoWordmarkClassName"
        alt="Bydata logo wordmark"
        :src="bydataLogoWordmark"
      />
      <div :class="['div', frameClassName]">
        <HeadbarMenu
          v-if="visible"
          class="headbar-menu-instance"
          menuItemText="Menu Item"
          state="default"
        />

        <HeadbarMenu
          v-if="visible1"
          class="headbar-menu-instance"
          menuItemText="Menu Item"
          state="default"
        />

        <HeadbarMenu
          v-if="visible2"
          class="headbar-menu-instance"
          menuItemText="Menu Item"
          state="default"
        />

        <HeadbarMenu
          v-if="visible3"
          class="headbar-menu-instance"
          menuItemText="Menu Item"
          state="default"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import HeadbarMenu from "./HeadbarMenu.vue";

export default Vue.extend({
  name: "Header",
  components: {
    HeadbarMenu,
  },
  props: {
    responsiveness: {
      type: String as PropType<"m-768">,
      default: "m-768",
    },
    className: {
      type: String,
      default: "",
    },
    bydataLogoWordmarkClassName: {
      type: String,
      default: "",
    },
    bydataLogoWordmark: {
      type: String,
      default: "/static/img/bydata-logo-wordmark-medium.svg",
    },
    frameClassName: {
      type: String,
      default: "",
    },
    visible: {
      type: Boolean,
      default: true,
    },
    visible1: {
      type: Boolean,
      default: true,
    },
    visible2: {
      type: Boolean,
      default: true,
    },
    visible3: {
      type: Boolean,
      default: true,
    },
  },
});
</script>


<style scoped>
.header {
  -webkit-backdrop-filter: blur(4px) brightness(100%);
  align-items: flex-start;
  backdrop-filter: blur(4px) brightness(100%);
  background-color: var(--neutral-5);
  border-bottom-style: solid;
  border-bottom-width: 1px;
  border-color: var(--neutral-10);
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 32px;
  position: relative;
  width: 768px;
}

.header .frame {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  justify-content: space-between;
  position: relative;
  width: 100%;
}

.header .bydata-logo-wordmark {
  height: 48px;
  position: relative;
  width: 128px;
}

.header .div {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  gap: 40px;
  position: relative;
}

.header .headbar-menu-instance {
  flex: 0 0 auto !important;
}

</style>
