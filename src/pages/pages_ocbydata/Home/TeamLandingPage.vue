<template>
  <div style="padding: 0 !important;">
    <Xs class="d-sm-none"/>
    <S class="d-none d-sm-block d-md-none"/>
    <M class="d-none d-md-block d-lg-none"/>
    <L class="d-none d-lg-block d-xl-none"/>
    <Xl class="d-none d-xl-block"/>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import Xs from "@/pages/pages_ocbydata/Home/Xs/Xs.vue";
import S from "@/pages/pages_ocbydata/Home/S/S.vue";
import M from "@/pages/pages_ocbydata/Home/M/M.vue";
import L from "@/pages/pages_ocbydata/Home/L/L.vue";
import Xl from "@/pages/pages_ocbydata/Home/Xl/Xl.vue";

export default Vue.extend({
  name: "Frame",
  components: {
    Xs,
    S,
    M,
    L,
    Xl
  },
  props: {
    buttonText: {
      type: String,
      default: "Eine Nachricht schreiben",
    },
    className: {
      type: String,
      default: "",
    },
    divClassName: {
      type: String,
      default: "",
    },
    size: {
      type: String,
      default: "large",
    },
    state: {
      type: String,
      default: "default",
    },
    type: {
      type: String,
      default: "secondary",
    },
  },
});
</script>


<style>


:root {
  --blue-primaryblue-10: rgba(243, 251, 255, 1);
  --blue-primaryblue-100-secondary: rgba(0, 63, 111, 1);
  --blue-primaryblue-110: rgba(9, 49, 80, 1);
  --blue-primaryblue-20-tertiary: rgba(212, 237, 252, 1);
  --blue-primaryblue-30: rgba(174, 223, 248, 1);
  --blue-primaryblue-40: rgba(103, 197, 240, 1);
  --blue-primaryblue-50: rgba(43, 175, 233, 1);
  --blue-primaryblue-60-primary: rgba(0, 159, 227, 1);
  --blue-primaryblue-70: rgba(1, 150, 216, 1);
  --blue-primaryblue-80: rgba(1, 114, 173, 1);
  --blue-primaryblue-90: rgba(1, 81, 132, 1);
  --copy-copy-large-regular-font-family: "Inter Variable", Helvetica;
  --copy-copy-large-regular-font-size: 16px;
  --copy-copy-large-regular-font-style: normal;
  --copy-copy-large-regular-font-weight: 400;
  --copy-copy-large-regular-letter-spacing: 0px;
  --copy-copy-large-regular-line-height: 26px;
  --copy-copy-large-semibold-font-family: "Inter Variable", Helvetica;
  --copy-copy-large-semibold-font-size: 16px;
  --copy-copy-large-semibold-font-style: normal;
  --copy-copy-large-semibold-font-weight: 600;
  --copy-copy-large-semibold-letter-spacing: 0px;
  --copy-copy-large-semibold-line-height: 26px;
  --copy-copy-small-regular-font-family: "Inter Variable", Helvetica;
  --copy-copy-small-regular-font-size: 15px;
  --copy-copy-small-regular-font-style: normal;
  --copy-copy-small-regular-font-weight: 400;
  --copy-copy-small-regular-letter-spacing: 0px;
  --copy-copy-small-regular-line-height: 24px;
  --copy-copy-small-semibold-font-family: "Inter Variable", Helvetica;
  --copy-copy-small-semibold-font-size: 15px;
  --copy-copy-small-semibold-font-style: normal;
  --copy-copy-small-semibold-font-weight: 600;
  --copy-copy-small-semibold-letter-spacing: 0px;
  --copy-copy-small-semibold-line-height: 160.0000023841858%;
  --greengreen-20: rgba(232, 248, 225, 1);
  --greengreen-30: rgba(194, 234, 175, 1);
  --greengreen-40: rgba(154, 219, 124, 1);
  --greengreen-50: rgba(112, 204, 68, 1);
  --greengreen-60: rgba(89, 164, 54, 1);
  --greengreen-70: rgba(61, 110, 38, 1);
  --greengreen-80: rgba(46, 82, 29, 1);
  --headline-5-font-family: "Inter Variable", Helvetica;
  --headline-5-font-size: 16px;
  --headline-5-font-style: normal;
  --headline-5-font-weight: 700;
  --headline-5-letter-spacing: 0px;
  --headline-5-line-height: 24px;
  --headlines-caption-font-family: "Inter Variable", Helvetica;
  --headlines-caption-font-size: 12px;
  --headlines-caption-font-style: normal;
  --headlines-caption-font-weight: 700;
  --headlines-caption-letter-spacing: 0px;
  --headlines-caption-line-height: 150%;
  --headlines-headline-1-font-family: "Space Grotesk", Helvetica;
  --headlines-headline-1-font-size: 72px;
  --headlines-headline-1-font-style: normal;
  --headlines-headline-1-font-weight: 700;
  --headlines-headline-1-letter-spacing: 0px;
  --headlines-headline-1-line-height: 76px;
  --headlines-headline-2-font-family: "Space Grotesk", Helvetica;
  --headlines-headline-2-font-size: 48px;
  --headlines-headline-2-font-style: normal;
  --headlines-headline-2-font-weight: 700;
  --headlines-headline-2-letter-spacing: 0px;
  --headlines-headline-2-line-height: 56px;
  --headlines-headline-3-font-family: "Inter Variable", Helvetica;
  --headlines-headline-3-font-size: 40px;
  --headlines-headline-3-font-style: normal;
  --headlines-headline-3-font-weight: 700;
  --headlines-headline-3-letter-spacing: -0.4px;
  --headlines-headline-3-line-height: 48px;
  --headlines-headline-4-font-family: "Inter Variable", Helvetica;
  --headlines-headline-4-font-size: 24px;
  --headlines-headline-4-font-style: normal;
  --headlines-headline-4-font-weight: 700;
  --headlines-headline-4-letter-spacing: 0px;
  --headlines-headline-4-line-height: 36px;
  --headlines-headline-5-font-family: "Inter Variable", Helvetica;
  --headlines-headline-5-font-size: 20px;
  --headlines-headline-5-font-style: normal;
  --headlines-headline-5-font-weight: 600;
  --headlines-headline-5-letter-spacing: 0px;
  --headlines-headline-5-line-height: 28px;
  --mobile-headlines-headline-1-font-family: "Space Grotesk", Helvetica;
  --mobile-headlines-headline-1-font-size: 56px;
  --mobile-headlines-headline-1-font-style: normal;
  --mobile-headlines-headline-1-font-weight: 700;
  --mobile-headlines-headline-1-letter-spacing: 0px;
  --mobile-headlines-headline-1-line-height: 56px;
  --mobile-headlines-headline-2-font-family: "Space Grotesk", Helvetica;
  --mobile-headlines-headline-2-font-size: 32px;
  --mobile-headlines-headline-2-font-style: normal;
  --mobile-headlines-headline-2-font-weight: 700;
  --mobile-headlines-headline-2-letter-spacing: 0px;
  --mobile-headlines-headline-2-line-height: 40px;
  --mobile-headlines-headline-3-font-family: "Inter Variable", Helvetica;
  --mobile-headlines-headline-3-font-size: 28px;
  --mobile-headlines-headline-3-font-style: normal;
  --mobile-headlines-headline-3-font-weight: 700;
  --mobile-headlines-headline-3-letter-spacing: -0.28px;
  --mobile-headlines-headline-3-line-height: 38px;
  --mobile-headlines-headline-4-font-family: "Inter Variable", Helvetica;
  --mobile-headlines-headline-4-font-size: 22px;
  --mobile-headlines-headline-4-font-style: normal;
  --mobile-headlines-headline-4-font-weight: 700;
  --mobile-headlines-headline-4-letter-spacing: 0px;
  --mobile-headlines-headline-4-line-height: 32px;
  --neutral-0: rgba(255, 255, 255, 1);
  --neutral-10: rgba(241, 241, 243, 1);
  --neutral-100: rgba(11, 26, 37, 1);
  --neutral-20: rgba(230, 231, 233, 1);
  --neutral-30: rgba(213, 215, 218, 1);
  --neutral-5: rgba(250, 250, 251, 1);
  --neutral-60: rgba(104, 113, 120, 1);
  --neutral-80: rgba(61, 73, 82, 1);
  --neutral-90: rgba(37, 51, 61, 1);
  --open-data-tokens-border-radius: 8px;
  --open-data-tokens-spacer-1: 4px;
  --open-data-tokens-spacer-2: 8px;
  --open-data-tokens-spacer-3: 16px;
  --open-data-tokens-spacer-4: 24px;
  --open-data-tokens-spacer-5: 48px;
  --open-data-tokens-spacer-custom-1: 32px;
  --open-data-tokens-spacing-m: 32px;
  --orangeorange-20: rgba(255, 238, 219, 1);
  --orangeorange-30: rgba(255, 215, 167, 1);
  --orangeorange-40: rgba(255, 191, 117, 1);
  --orangeorange-50: rgba(255, 167, 65, 1);
  --orangeorange-60: rgba(197, 126, 43, 1);
  --orangeorange-70: rgba(124, 80, 28, 1);
  --orangeorange-80: rgba(93, 60, 21, 1);
  --redred-20: rgba(255, 239, 240, 1);
  --redred-30: rgba(255, 199, 203, 1);
  --redred-40: rgba(255, 159, 164, 1);
  --redred-50: rgba(252, 117, 125, 1);
  --redred-60: rgba(229, 59, 70, 1);
  --redred-70: rgba(169, 36, 44, 1);
  --violetviolet-20: rgba(254, 239, 255, 1);
  --violetviolet-30: rgba(249, 202, 252, 1);
  --violetviolet-40: rgba(242, 165, 248, 1);
  --violetviolet-50: rgba(234, 124, 243, 1);
  --violetviolet-60: rgba(196, 75, 206, 1);
  --violetviolet-70: rgba(135, 46, 143, 1);
  --violetviolet-80: rgba(101, 35, 107, 1);
  --yellowyellow-20: rgba(255, 249, 199, 1);
  --yellowyellow-30: rgba(255, 240, 123, 1);
  --yellowyellow-40: rgba(248, 225, 23, 1);
  --yellowyellow-50: rgba(225, 202, 8, 1);
  --yellowyellow-60: rgba(166, 150, 1, 1);
  --yellowyellow-70: rgba(120, 108, 0, 1);
  --yellowyellow-80: rgba(94, 84, 0, 1);
}
</style>
