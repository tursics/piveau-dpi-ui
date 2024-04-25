<template>
  <div class="cards-article">
    <div :class="['base-cards', `state-0-${state}`]">
      <div class="content-image-locked">
        <div class="content-image"></div>
        <div class="div-2"></div>
      </div>
      <div class="base-cards-body">
        <div class="title-subtitle">
          <div class="article-title">{{ text }}</div>
        </div>
        <p class="some-quick-example">{{ text1 }}</p>
        <div class="text-wrapper-2">6 Min. Lesezeit</div>
        <div class="links">
          <div class="div-wrapper">
            <div class="text-wrapper-3">Artikel lesen</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";

export default Vue.extend({
  name: "CardsArticle",
  props: {
    state: {
      type: String as PropType<"hover-oncard" | "default">,
      required: true,
    },
    className: {
      type: [String, Object, Array],
      default: "",
    },
    text: {
      type: String,
      default: "Article title",
    },
    text1: {
      type: String,
      default:
        "Some quick example text to build on the card title and make up the bulk of the card's content. Some quick example text to build on the card title and make up the bulk of the card's content.",
    },
  },
});
</script>


<style scoped>


.cards-article {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  position: relative;
  width: 296px;
}

.cards-article .base-cards {
  align-items: flex-start;
    background-color: var(--neutral-0);
  border-bottom-style: solid;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.cards-article .content-image-locked {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  width: 100%;
}

.cards-article .content-image {
  background-color: var(--componentsimagefill);
  height: 166px;
  width: 296px;
}

.cards-article .div-2 {
    flex: 0 0 auto;
  position: relative;
  transform: rotate(-34.12deg);
  width: 100%;
}

.cards-article .base-cards-body {
  align-items: flex-start;
    background-color: var(--neutral-0);
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  position: relative;
  width: 100%;
}

.cards-article .title-subtitle {
  align-items: flex-start;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 6px;
  position: relative;
  width: 100%;
}

.cards-article .article-title {
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
    display: -webkit-box;
  font-family: var(--mobile-headlines-headline-4-font-family);
  font-size: var(--mobile-headlines-headline-4-font-size);
  font-style: var(--mobile-headlines-headline-4-font-style);
  font-weight: var(--mobile-headlines-headline-4-font-weight);
  letter-spacing: var(--mobile-headlines-headline-4-letter-spacing);
  line-height: var(--mobile-headlines-headline-4-line-height);
    overflow: hidden;
  position: relative;
  text-overflow: ellipsis;
}

.cards-article .some-quick-example {
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
    color: var(--neutral-90);
  display: -webkit-box;
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
  overflow: hidden;
  position: relative;
  text-overflow: ellipsis;
}

.cards-article .text-wrapper-2 {
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
    color: var(--neutral-60);
  display: -webkit-box;
  font-family: var(--copy-copy-small-regular-font-family);
  font-size: var(--copy-copy-small-regular-font-size);
  font-style: var(--copy-copy-small-regular-font-style);
  font-weight: var(--copy-copy-small-regular-font-weight);
  letter-spacing: var(--copy-copy-small-regular-letter-spacing);
  line-height: var(--copy-copy-small-regular-line-height);
  overflow: hidden;
  position: relative;
  text-overflow: ellipsis;
}

.cards-article .links {
  align-items: center;
  display: inline-flex;
  flex: 0 0 auto;
  gap: 24px;
  position: relative;
}

.cards-article .div-wrapper {
  align-items: center;
  display: inline-flex;
  flex: 0 0 auto;
  gap: 4px;
  position: relative;
}

.cards-article .text-wrapper-3 {
  color: var(--blue-primaryblue-80);
  font-family: var(--copy-copy-large-regular-font-family);
  font-size: var(--copy-copy-large-regular-font-size);
  font-style: var(--copy-copy-large-regular-font-style);
  font-weight: var(--copy-copy-large-regular-font-weight);
  letter-spacing: var(--copy-copy-large-regular-letter-spacing);
  line-height: var(--copy-copy-large-regular-line-height);
    position: relative;
  text-align: center;
  white-space: nowrap;
  width: fit-content;
}

.cards-article .state-0-default {
  border-bottom-width: 1px;
  border-color: var(--neutral-20);
}

.cards-article .state-0-hover-oncard {
  border-bottom-width: 3px;
  border-color: var(--blue-primaryblue-60-primary);
}

.cards-article .base-cards.state-0-default .article-title {
  color: #003f6f;
}

.cards-article .base-cards.state-0-hover-oncard .article-title {
  color: var(--blue-primaryblue-60-primary);
}

</style>
