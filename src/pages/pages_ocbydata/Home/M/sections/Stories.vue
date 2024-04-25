<template>
  <div class="stories">
    <div class="stories-wrapper">
      <div class="text-wrapper-18">STORIES</div>
    </div>
    <div class="cards">
      <CardsArticle
        class="cards-article-instance"
        contentImageClassName="cards-article-2"
        state="default"
        text="Wie wir mit Kommunen arbeiten"
      />
      <CardsArticle
        class="cards-article-instance"
        contentImageClassName="cards-article-2"
        state="default"
        text="Effiziente KFZ-Bearbeitung in Ingolstadt"
        text1="Wie die Stadt Ingolstadt durch Open Data ihre Bearbeitungszeiten drastisch reduzierte."
      />
      <CardsArticle
        class="cards-article-instance"
        contentImageClassName="cards-article-2"
        state="default"
        text="Ein Rückblick und unsere Learnings dafür, wie man Open Dara vorantreiben kann."
        text1="Ein Rückblick und unsere Learnings dafür, wie man Open Dara vorantreiben kann."
      />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import CardsArticle from "@/pages/pages_ocbydata/Home/components/CardsArticle.vue";

export default Vue.extend({
  name: "Stories",
  components: {
    CardsArticle,
  },
});
</script>


<style scoped>


 .stories {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 64px;
  padding: 80px 32px;
  position: relative;
  width: 100%;
}

.stories .stories-wrapper {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  max-width: 1280px;
  position: relative;
  width: 100%;
}

.stories .text-wrapper-18 {
    color: var(--neutral-10);
  font-family: var(--headlines-caption-font-family);
  font-size: var(--headlines-caption-font-size);
  font-style: var(--headlines-caption-font-style);
  font-weight: var(--headlines-caption-font-weight);
  letter-spacing: var(--headlines-caption-letter-spacing);
  line-height: var(--headlines-caption-line-height);
    position: relative;
  text-align: center;
}

.stories .cards {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  gap: 16px;
  justify-content: center;
  max-width: 1280px;
  position: relative;
  width: 100%;
}

.stories .cards-article-instance {
  flex: 1 !important;
  flex-grow: 1 !important;
  width: unset !important;
}

.stories .cards-article-2 {
  height: 126px !important;
  width: 224px !important;
}

</style>
