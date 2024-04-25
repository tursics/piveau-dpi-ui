<template>
  <div
    :class="['header', className]"
  >
    <div class="frame">
      <img
        class="bydata-logo-wordmark"
        alt="Bydata logo wordmark"
        :src="bydataLogoWordmark"
      />
      <List class="list-1" color="#0B1A25" />
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import List from "../icons/List.vue";

export default Vue.extend({
  name: "Header",
  components: {
    List,
  },
  props: {
    responsiveness: {
      type: String as PropType<"XS-576">,
      default: "XS-576",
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
  width: 360px;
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

.header .list-1 {
  height: 32px !important;
  position: relative !important;
  width: 32px !important;
}

</style>
