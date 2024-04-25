<template>
  <div class="stories">
    <div class="section-title">
      <div class="text-wrapper-14">STORIES</div>
    </div>
    <div class="cards">
      <CardsArticle
        class="cards-article-instance"
        contentImageClass="cards-article-3"
        contentImageLockedClass="cards-article-2"
        state="default"
        text="Wie wir mit Kommunen arbeiten"
        text1="Ein Einblick, wie wir Kommunen als strategische Partner in Open Data einbinden."
      />
      <CardsArticle
        class="cards-article-instance"
        contentImageClass="cards-article-3"
        contentImageLockedClass="cards-article-2"
        state="default"
        text="Effiziente KFZ-Bearbeitung in Ingolstadt"
        text1="Wie die Stadt Ingolstadt durch Open Data ihre Bearbeitungszeiten drastisch reduzierte."
      />
      <CardsArticle
        class="cards-article-instance"
        contentImageClass="cards-article-3"
        contentImageLockedClass="cards-article-2"
        state="default"
        text="Ein Rückblick und unsere Learnings dafür, wie man Open Dara vorantreiben kann."
        text1="Ein Rückblick und unsere Learnings dafür, wie man Open Dara vorantreiben kann."
      />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import CardsArticle from "../../components/CardsArticle.vue";

export default Vue.extend({
  name: "Stories",
  components: {
    CardsArticle,
  },
});
</script>


<style scoped>


 .stories {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  padding: 80px 32px;
  position: relative;
  width: 100%;
}

.stories .section-title {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.stories .text-wrapper-14 {
    color: var(--neutral-10);
  font-family: var(--headlines-caption-font-family);
  font-size: var(--headlines-caption-font-size);
  font-style: var(--headlines-caption-font-style);
  font-weight: var(--headlines-caption-font-weight);
  letter-spacing: var(--headlines-caption-letter-spacing);
  line-height: var(--headlines-caption-line-height);
    position: relative;
}

.stories .cards {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 32px;
  position: relative;
  width: 100%;
}

.stories .cards-article-instance {
  align-self: stretch !important;
  flex: 0 0 auto !important;
  width: 100% !important;
}

.stories .cards-article-2 {
  overflow: unset !important;
}

.stories .cards-article-3 {
  height: 287px !important;
  width: 512px !important;
}

</style>
