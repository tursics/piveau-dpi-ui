<template>
  <div class="container">
    <h1 class="title">Impressum</h1>
    <div class="container">
        <section>
          <h2>Herausgeber</h2> <br>
          <p>
              <b>byte – Bayerische Agentur für Digitales GmbH Oskar-von-Miller-Ring 35</b><br>
              80333 München <br>
              Telefon: 0162 / 2019793 <br>
              E-Mail: kontakt@byte.bayern <br>
          </p>

          <p>
            Vertretungsberechtigte: <br>
            Antonia Zierer (Geschäftsführerin) <br>
            Thorsten Kühnel (Geschäftsführer) <br>
          </p>
          <p>
            Registergericht: Amtsgericht München, HRB 273196 <br>
            USt-Identifikationsnummer (gemäß § 27 a Umsatzsteuergesetz): DE354823776 <br>
          </p>
        </section>
        
        <section>
          <h2>Bildnachweis</h2> <br>
          <p>
            Die Bildrechte für die auf dieser Webseite verwendeten Bilder sind geklärt.
             Quellenangaben erfolgen in der Bildunterschrift oder im Alternativtext zum Bild. 
             Bilder ohne explizite Quellenangaben sind grundsätzlich mit Quelle 
             „byte – Bayerische Agentur für Digitales GmbH” zu führen. 
             Ihre Nutzung bedarf der Zustimmung der byte – Bayerische Agentur für Digitales GmbH. 
             Sollten Sie sich, trotz aller Sorgfalt unserer Arbeit, in einem Bildrecht verletzt fühlen, 
             wenden Sie sich bitte an kontakt@byte.bayern.
          </p>
        </section>

        <section>
          <h2>Haftungsausschluss</h2> <br>
          <p>
            Alle auf dieser Internetseite bereitgestellten Informationen haben wir nach bestem Wissen und Gewissen erarbeitet und geprüft.
            Eine Gewähr für die jederzeitige Aktualität, 
            Richtigkeit, 
            Vollständigkeit und Verfügbarkeit der bereit gestellten Informationen können wir allerdings nicht übernehmen. 
            Ein Vertragsverhältnis mit den Nutzern des Internetangebots kommt nicht zustande. 
            Wir haften nicht für Schäden, die durch die Nutzung dieses Internetangebots entstehen. 
            Dieser Haftungsausschluss gilt nicht, soweit die Vorschriften des § 839 BGB 
            (Haftung bei Amtspflichtverletzung) einschlägig sind. 
            Für etwaige Schäden, die beim Aufrufen oder Herunterladen von Daten durch Schadsoftware 
            oder der Installation oder Nutzung von Software verursacht werden, übernehmen wir keine Haftung.
          </p>
        </section>
        
        
    </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "Imprint",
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
  