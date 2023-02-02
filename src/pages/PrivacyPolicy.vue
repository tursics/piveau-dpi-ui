<template>
    <div class="container">
        <h1 class="title">Datenschutzerklärung</h1>
        <!-- <h2>Herausgeber</h2> -->
        <p>
            Text wird noch geliefert
        </p>
    </div>
  </template>
  
  <script>
  export default {
    name: "PrivacyPolicy",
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
  