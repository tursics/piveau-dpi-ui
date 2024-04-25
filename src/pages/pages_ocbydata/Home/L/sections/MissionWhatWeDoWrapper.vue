<template>
  <div class="mission-what-we-do-wrapper">
    <div class="stories-wrapper">
      <div class="stories">STORIES</div>
    </div>
    <div class="frame-4">
      <CardsArticle
        class="cards-article-instance"
        contentImageClass="cards-article-2"
        state="default"
        text="Wie wir mit Kommunen arbeiten"
      />
      <CardsArticle
        class="cards-article-instance"
        contentImageClass="cards-article-2"
        state="default"
        text="Effiziente KFZ-Bearbeitung in Ingolstadt"
        text1="Wie die Stadt Ingolstadt durch Open Data ihre Bearbeitungszeiten drastisch reduzierte."
      />
      <CardsArticle
        class="cards-article-instance"
        contentImageClass="cards-article-2"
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
  name: "MissionWhatWeDoWrapper",
  components: {
    CardsArticle,
  },
});
</script>


<style scoped>


.mission-what-we-do-wrapper {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 64px;
  padding: 80px 32px;
  position: relative;
  width: 100%;
}

.mission-what-we-do-wrapper .stories-wrapper {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--open-data-tokens-spacer-3);
  position: relative;
  width: 100%;
}

.mission-what-we-do-wrapper .stories {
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

.mission-what-we-do-wrapper .frame-4 {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  gap: 32px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.mission-what-we-do-wrapper .cards-article-instance {
  flex: 1 !important;
  flex-grow: 1 !important;
  width: unset !important;
}

.mission-what-we-do-wrapper .cards-article-2 {
  height: 162px !important;
  width: 288px !important;
}

</style>
