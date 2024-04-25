<template>
  <div class="team">
    <img class="vector-7" alt="Vector" src="/static/img/vector-2.png" />
    <div class="title">
      <div class="text-wrapper-16">Wir machen Bayern</div>
      <div class="tag">
        <div class="text-wrapper-17">#openbydata</div>
      </div>
    </div>
    <div class="profiles">
      <Ruth
        class="design-component-instance-node-3"
        :hasTitleAndName="false"
        ruth="/static/img/ruth-1.svg"
      />
      <div class="frame-4">
        <Bianca
          bianca="/static/img/bianca-2.svg"
          class="design-component-instance-node-3"
          :hasTitleAndName="false"
        />
        <Mitarbyterin
          class="design-component-instance-node-3"
          :hasTitleAndName="false"
          vector="/static/img/vector-57-1.png"
        />
      </div>
      <Luis
        class="design-component-instance-node-3"
        :hasTitleAndName="false"
        luis="/static/img/luis-1.svg"
      />
    </div>
    <ButtonOnlight
      :buttonText="buttonText"
      :size="size"
      :state="state"
      :type="type"
    />
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import Bianca from "@/pages/pages_ocbydata/Home/components/Bianca.vue";
import ButtonOnlight from "@/pages/pages_ocbydata/Home/components/ButtonOnlight.vue";
import Luis from "@/pages/pages_ocbydata/Home/components/Luis.vue";
import Mitarbyterin from "@/pages/pages_ocbydata/Home/components/Mitarbyterin.vue";
import Ruth from "@/pages/pages_ocbydata/Home/components/Ruth.vue";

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
      required: true,
    },
    size: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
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
  left: 14px;
  position: absolute;
  top: 65px;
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

.team .text-wrapper-16 {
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

.team .text-wrapper-17 {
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
