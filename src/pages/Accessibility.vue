<template>
    <div class="container">
        <h1 class="title">Erklärung zur Barrierefreiheit</h1>
        <!-- <h2>Herausgeber</h2> -->
        <p>
            Text wird noch geliefert
        </p>
    </div>
  </template>
  
  <script>
  export default {
    name: "Accessibility",
    methods: {
      onClick() {
        if (typeof this.action === "function") this.action();
      }
    }
  }
  </script>
  
  <style scoped>
    @import "../styles/static_pages.scss";

  </style>
  