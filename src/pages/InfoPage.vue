<template>
  <article>
    <h2>H2 Artikeltitel</h2>
    <p>
      Text
    </p>
    <img src="../assets/img/img-not-available.png" alt="Image Placeholder">
    <h3>H3</h3>
    <p>
      Text
    </p>
    <div class="callout">
      <h4>H4 Callout-Titel</h4>
      <p>
        Callout Text
      </p>
    </div>
    <ul>
      <li>
        Text
      </li>
    </ul>
  </article>
</template>

<style lang="scss" scoped>
article {
  display: flex;
  justify-content: center;
  flex-direction: column;
  max-width: 624px;
  margin-top: 0 !important;
  margin-bottom: 160px !important;
  padding: 0 !important;
  margin-left: auto;
  margin-right: auto;
}

h2 {
  margin-top: 160px;
  margin-bottom: 80px;
  font-size: 42px;
  color: var(--bayern);
}

h3 {
  margin-top: 96px;
}

h4 {
  margin-top: 24px;
}

img {
  margin: 96px auto;
  width: 100%;
  height: auto;
}

img + h2,
img + h3,
img + h4,
figure + h2,
figure + h3,
figure + h4 {
  margin-top: 0;
}

figure {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-top: 96px;
  margin-bottom: 96px;
}

figure img {
  margin: 0;
  margin-bottom: 16px;
}

figure figcaption {
  margin-left: auto;
  margin-right: auto;
}

p {
  margin-top: 16px;
}

.callout {
  position: relative;
  left: -32px;
  width: calc(100% + 64px);
  margin-top: 56px;
  padding: 32px;
  background-color: #f3fbff;
}

.callout + p,
.callout + ul {
  margin-top: 56px;
}


@media screen and (max-width: 784px) {
  article {
    margin-left: 80px;
    margin-right: 80px;
  }
}

@media screen and (max-width: 576px) {
  article {
    margin-bottom: 80px !important;
  }
  h2 {
    margin-top: 80px;
  }
}
</style >

<script>
export default {
  name: "ChangeMe",
  metaInfo() {
    const title = "ChangeMe";
    return {
      titleTemplate(chunk) {
        return title;
      },
    };
  }
}
</script>
