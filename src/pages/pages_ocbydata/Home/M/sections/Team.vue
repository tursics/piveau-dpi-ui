<template>
  <div class="team">
    <div class="title-3">
      <img class="vector-7" alt="Vector" src="/static/img/vector-2.png" />
      <div class="text-wrapper-22">Wir machen Bayern</div>
      <div class="tag">
        <div class="text-wrapper-23">#openbydata</div>
      </div>
    </div>
    <div class="profile">
      <Ruth
        class="design-component-instance-node-2"
        :hasTitleAndName="false"
        ruth="/static/img/ruth-1.svg"
        ruthClassName="design-component-instance-node-3"
      />
      <div class="frame-8">
        <Bianca
          :bianca="'/static/img/bianca-2.svg'"
          biancaClassName="design-component-instance-node-3"
          class="design-component-instance-node-2"
          :hasTitleAndName="false"
        />
        <Mitarbyterin
          class="design-component-instance-node-2"
          :hasTitleAndName="false"
          vector="/static/img/vector-57-1.png"
          vectorClassName="design-component-instance-node-3"
        />
      </div>
      <Luis
        class="design-component-instance-node-2"
        :hasTitleAndName="false"
        luis="/static/img/luis-1.svg"
        luisClassName="design-component-instance-node-3"
      />
    </div>
    <ButtonOnlight
      buttonText="Lerne das Team kennen"
      class="button-onlight-default-instance"
      size="large"
      state="default"
      type="secondary"
    />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Ruth from "../../components/Ruth.vue";
import Bianca from "../../components/Bianca.vue";
import Mitarbyterin from "../../components/Mitarbyterin.vue";
import Luis from "../../components/Luis.vue";
import ButtonOnlight from "../../components/ButtonOnlight.vue";

export default Vue.extend({
  name: "Team",
  components: {
    Ruth,
    Bianca,
    Mitarbyterin,
    Luis,
    ButtonOnlight,
  },
});
</script>


<style scoped>


 .team {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 80px;
  padding: 160px 32px;
  position: relative;
  width: 100%;
}

.team .title-3 {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 36px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.team .vector-7 {
  height: 425px;
  left: 166px;
  position: absolute;
  top: -137px;
  width: 374px;
}

.team .text-wrapper-22 {
  color: var(--blue-primaryblue-10);
  font-family: var(--headlines-headline-1-font-family);
  font-size: var(--headlines-headline-1-font-size);
  font-style: var(--headlines-headline-1-font-style);
  font-weight: var(--headlines-headline-1-font-weight);
  letter-spacing: var(--headlines-headline-1-letter-spacing);
  line-height: var(--headlines-headline-1-line-height);
    position: relative;
  white-space: nowrap;
  width: fit-content;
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

.team .text-wrapper-23 {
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

.team .profile {
  align-items: center;
    display: flex;
  flex: 0 0 auto;
  gap: 32px;
  justify-content: center;
  position: relative;
  width: 100%;
}

.team .design-component-instance-node-2 {
  flex: 0 0 auto !important;
  gap: 24px !important;
}

.team .design-component-instance-node-3 {
  height: 120px !important;
  width: 105px !important;
}

.team .frame-8 {
  align-items: flex-start;
  display: inline-flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 40px;
  position: relative;
}

.team .button-onlight-default-instance {
  flex: 0 0 auto !important;
}

</style>
