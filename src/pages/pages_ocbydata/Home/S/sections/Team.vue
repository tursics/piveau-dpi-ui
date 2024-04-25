<template>
  <div class="team">
    <img class="vector-7" alt="Vector" src="/static/img/vector-2.png" />
    <div class="title">
      <div class="text-wrapper-18">Wir machen Bayern</div>
      <div class="tag">
        <div class="text-wrapper-19">#openbydata</div>
      </div>
    </div>
    <div class="profiles">
      <Ruth class="design-component-instance-node-3" :hasTitleAndName="false" ruth="/static/img/ruth-1.svg" />
      <div class="frame-4">
        <Bianca class="design-component-instance-node-3" :hasTitleAndName="false" bianca="/static/img/bianca-2.svg" />
        <Mitarbyterin
          class="design-component-instance-node-3"
          :hasTitleAndName="false"
          vector="/static/img/vector-57-1.png"
        />
      </div>
      <Luis class="design-component-instance-node-3" :hasTitleAndName="false" luis="/static/img/luis-1.svg" />
    </div>
    <ButtonOnlight
      :buttonText="buttonText"
      class="design-component-instance-node-3"
      :size="size"
      :state="state"
      :type="type"
    />
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import Bianca from "../../components/Bianca.vue";
import ButtonOnlight from "../../components/ButtonOnlight.vue";
import Luis from "../../components/Luis.vue";
import Mitarbyterin from "../../components/Mitarbyterin.vue";
import Ruth from "../../components/Ruth.vue";

export default Vue.extend({
  name: "Team",
  components: {
    Bianca,
    ButtonOnlight,
    Luis,
    Mitarbyterin,
    Ruth,
  },
  props: {
    buttonText: {
      type: String,
      default: "Lerne das Team kennen",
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


<style scoped>

 .team {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 48px;
  padding: 160px 32px;
  position: relative;
  width: 100%;
}

.team .vector-7 {
  height: 378px;
  left: 122px;
  position: absolute;
  top: 37px;
  width: 331px;
}

.team .title {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 36px;
  position: relative;
  width: 100%;
}

.team .text-wrapper-18 {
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

.team .tag {
  align-items: center;
  background: linear-gradient(180deg, rgb(0, 159, 227) 0%, rgb(23, 113, 248) 46%, rgb(92, 91, 204) 100%);
  border-radius: 81px;
  display: inline-flex;
  flex: 0 0 auto;
  gap: 8px;
  padding: 16px;
  position: relative;
}

.team .text-wrapper-19 {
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

.team .profiles {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  gap: 32px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.team .design-component-instance-node-3 {
  flex: 0 0 auto !important;
}

.team .frame-4 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 40px;
  position: relative;
}

</style>
