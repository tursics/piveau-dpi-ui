<template>
    <div class="container">
        <h1>Erklärung zur Barrierefreiheit</h1>
        <!-- <h2>Herausgeber</h2>
        <p>
            <b>byte – Bayerische Agentur für Digitales GmbH Oskar-von-Miller-Ring 35</b><br>
            80333 München <br>
            Telefon: 0162 / 2019793 <br>
            E-Mail: kontakt@byte.bayern <br>
        </p> -->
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
    .container {
        color: #003F6F;
        min-height: 100px;
    }
  </style>
  