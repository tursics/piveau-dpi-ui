<template>
    <div class="static-page container">
        <h1 class="title">Landing Page</h1>
        <!-- <h2>Herausgeber</h2> -->
        <p>
            under construction...
        </p>
    </div>
  </template>
  
  <script>
  export default {
    name: "LandingPage",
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
  