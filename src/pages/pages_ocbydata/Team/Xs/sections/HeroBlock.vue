<template>
  <div class="hero-block">
    <img class="vector-2" alt="Vector" src="/static/img/vector-2.png" />
    <div class="title-and-tag">
      <div class="text-wrapper-9">Wir machen Bayern</div>
      <div class="tag">
        <div class="text-wrapper-10">#openbydata</div>
      </div>
    </div>
    <div class="profiles">
      <Ruth
        class="design-component-instance-node-2"
        :hasTitleAndName="false"
        ruth="/static/img/ruth-1.svg"
      />
      <div class="frame-6">
        <Bianca
          bianca="/static/img/bianca-1.svg"
          class="design-component-instance-node-2"
          :hasTitleAndName="false"
        />
        <Mitarbyterin
          class="design-component-instance-node-2"
          :hasTitleAndName="false"
        />
      </div>
      <Luis
        class="design-component-instance-node-2"
        :hasTitleAndName="false"
        luis="/static/img/luis-1.svg"
      />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Ruth from "../../components/Ruth.vue";
import Bianca from "../../components/Bianca.vue";
import Mitarbyterin from "../../components/Mitarbyterin.vue";
import Luis from "../../components/Luis.vue";

export default Vue.extend({
  name: "HeroBlock",
  components: {
    Ruth,
    Bianca,
    Mitarbyterin,
    Luis,
  },
});
</script>


<style scoped>
 .hero-block {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  padding: 160px 32px 80px;
  position: relative;
  width: 100%;
  z-index: 5;
}

.hero-block .vector-2 {
  height: 378px;
  left: 14px;
  position: absolute;
  top: 83px;
  width: 331px;
}

.hero-block .title-and-tag {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 24px;
  position: relative;
  width: 100%;
}

.hero-block .text-wrapper-9 {
    color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-1-font-family);
  font-size: var(--mobile-headlines-headline-1-font-size);
  font-style: var(--mobile-headlines-headline-1-font-style);
  font-weight: var(--mobile-headlines-headline-1-font-weight);
  letter-spacing: var(--mobile-headlines-headline-1-letter-spacing);
  line-height: var(--mobile-headlines-headline-1-line-height);
    position: relative;
  text-align: center;
}

.hero-block .tag {
  align-items: center;
  background: linear-gradient(180deg, rgb(0, 159, 227) 0%, rgb(23, 113, 248) 46%, rgb(92, 91, 204) 100%);
  border-radius: 81px;
  display: inline-flex;
  flex: 0 0 auto;
  gap: 8px;
  padding: 16px;
  position: relative;
}

.hero-block .text-wrapper-10 {
  color: var(--blue-primaryblue-10);
  font-family: var(--mobile-headlines-headline-2-font-family);
  font-size: var(--mobile-headlines-headline-2-font-size);
  font-style: var(--mobile-headlines-headline-2-font-style);
  font-weight: var(--mobile-headlines-headline-2-font-weight);
  letter-spacing: var(--mobile-headlines-headline-2-letter-spacing);
  line-height: var(--mobile-headlines-headline-2-line-height);
    position: relative;
  text-align: center;
  width: 264px;
}

.hero-block .profiles {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  gap: 32px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.hero-block .design-component-instance-node-2 {
  flex: 0 0 auto !important;
}

.hero-block .frame-6 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 40px;
  position: relative;
}

</style>
