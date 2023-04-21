<template>
    <div id="landing-page" class="">
        <div class="layer lp-first-layer d-flex justify-content-between">
          <div class="fl-container-left d-flex flex-column">
            <div class="d-flex flex-column">
              <h1 class="fl-banner">
                <span class="byte-color">Offene Daten</span><br>
                <span>aus Bayern</span>
              </h1>
              <span class="fl-subtitle">
                Hier finden Datenbegeisterte freie Datensätze und die Verwaltung Unterstützung, um mehr Daten zu teilen.
                Damit schaffen wir gemeinsam - Verwaltung, Unternehmen, aber auch Wissenschaft und Zivilgesellschaft - Mehrwert für uns alle.
              </span>
              <div class="fl-btns-container d-flex flex-wrap">
                <router-link class="primary-button fl-main-btn" to="/datasets">Daten entdecken</router-link>
                <router-link class="primary-button inverted underlined" to="/dataprovider">Daten liefern</router-link>
              </div>
            </div>
          </div>
          <div class="fl-side-image responsive-remove col-5">
            <img src="../assets/img/landing_page/hero-landingpage.png" alt="">
          </div>
        </div>

        <div class="layer lp-second-layer d-flex" id="lp-second-layer">
          <div class="sl-side-image responsive-remove">
            <img src="../assets/img/landing_page/icon-data_900x900.png" alt="">
          </div>
          <div class="sl-text d-flex flex-column">
            <span class="section-title">UNSERE VISION</span>
            <h2 class="sl-banner">
              <span>Ein besseres Bayern</span>
              <span>durch Daten: </span>
              <span class="byte-color">Einfach,</span>
              <span class="byte-color">vertrauens&shy;würdig,</span>
              <span class="byte-color">vernetzt.</span>
            </h2>
          </div>
        </div>
        <div class="layer lp-third-layer">
          <!-- <div class="tl-image">
            <img src="../assets/img/landing_page/illus-arrowedpath.png" alt="">
          </div> -->
          <div class="tl-text-left d-flex flex-column">
            <span class="section-title">EURE IDEEN</span>
            <h2 class="tl-banner"><span>Open Data Bayern<br> mitgestalten</span></h2>
            <span class="tl-subtitle">Nur mit euren Ideen und Feedback <br>
                  kann Open Data Bayern richtig gut <br>
                  werden. Schreibt uns!</span>
            <span class="primary-button byte" role="button"><a href="https://form.typeform.com/to/ldJB4nbY/" target="_blank">Ideen teilen</a></span>
          </div>
          <div class="tl-text-right d-flex flex-column justify-content-end">
            <span>Open Data Bayern ist gerade noch ein “Minimum Viable <br> Product”, also eine erste Version. 
              Feedback und Ideen <br> helfen uns, die Plattform immer besser zu machen. <br><br>
            Interesse an einem Austausch zu Open Data?<br>
            Wir freuen uns auch auf eine <a href=" mailto:open-data@byte.bayern"><u>E-Mail</u></a>!</span>
          </div>
        </div>
        <div class="layer lp-fourth-layer">
          <div class="fol-container d-flex flex-column align-items-center">
            <h2 class="fol-header">Daten zum Loslegen</h2>
            <div class="fol-cards d-flex justify-content-around flex-wrap">
              <div class="fol-card blue d-flex flex-column justify-content-between">
                <div class="fol-card-image">
                  <img src="../assets/img/landing_page/icon-cartogram_64x64.png" alt="">
                </div>
                <div class="fol-card-text">
                  <span class="fol-card-header">Geologische Karte von Bayern</span><br>
                  <span class="fol-card-subheader">Bayerisches Landesamt für Umwelt</span><br><br>
                  <span class="fol-card-subtitle">Kartendaten im Maßstab 1:500.000 über die Gesteinsverbreitung in ganz Bayern.</span>
                </div>
                <div class="fol-card-icon" role="button">
                    <a href="/datasets/2dce0ec9-927f-450c-9d2c-5a92da91ab62?locale=de">
                      <img src="../assets/icon/icon-nextcircled.svg" alt="Zum Datensatz: Geologische Karte von Bayern">
                    </a>
                </div>
              </div>
              <div class="fol-card yellow d-flex flex-column justify-content-between">
                <div class="fol-card-image">
                  <img src="../assets/img/landing_page/icon-tap_64x64.png" alt="">
                </div>
                <div class="fol-card-text">
                  <span class="fol-card-header">Brauereigasthöfe in Bayern</span><br>
                  <span class="fol-card-subheader">Bayerischer Brauerbund</span><br><br>
                  <span class="fol-card-subtitle">Standorte von über 400 Brauereigasthöfen und -wirtschaften mit bayerischem Bier.</span>
                </div>
                <div class="fol-card-icon" role="button">
                  <a href="/datasets/7c5e2da2-e7fc-4380-a757-4fd22f6ecc6b?locale=de">
                      <img src="../assets/icon/icon-nextcircled.svg" alt="Zum Datensatz: Brauereigasthöfe in Bayern">
                  </a>
                </div>
              </div>
              <div class="fol-card pink d-flex flex-column justify-content-between">
                <div class="fol-card-image">
                  <img src="../assets/img/landing_page/icon-castle_64x64.png" alt="">
                </div>
                <div class="fol-card-text">
                  <span class="fol-card-header">Bayerische Schlösser in 3D</span><br>
                  <span class="fol-card-subheader">Bayerisches Landesamt für Digitalisierung, Breitband und Vermessung</span><br><br>
                  <span class="fol-card-subtitle">Hochauflösende und fotorealistische 3D-Modelle acht bayerischer Schlösser.</span>
                </div>
                <div class="fol-card-icon" role="button">
                  <a href="/datasets/c9a3cb66-17fc-4865-a745-f541eddb191f~~1?locale=de">
                      <img src="../assets/icon/icon-nextcircled.svg" alt="Zum Datensatz: Bayerische Schlösser in 3D">
                  </a>
                </div>
              </div>
            </div>
            <router-link to="/datasets"><div class="fol-button primary-button" role="button">Mehr Daten entdecken</div></router-link>
          </div>
        </div>
        <div class="layer lp-fifth-layer d-flex flex-column align-items-center">
          <h2 class="fil-header">Unsere starken Partner</h2>
          <div class="fil-logos-container d-flex">
            <a href="https://www.fokus.fraunhofer.de/"><img class="fraunhofer-logo img-fluid" src="../assets/img/logos/fokus_rgb.png" alt="Frauenhofer Fokus Logo"></a>
            <a href="https://www.gdi.bayern.de/"><img class="gdiby-logo img-fluid" src="../assets/img/logos/Logo_GDI-BY_2014_300dpi_transparent.png" alt="Geodateninfrastruktur Bayern Logo"></a>
            <a href="https://www.stmd.bayern.de/"><img class="img-fluid" src="../assets/img/logos/StMD_RGB_Verbundlogo_Farbig_oS.png" alt="Bayerisches Staatsministerium für Digitales Logo"></a>
            <a href="https://www.dksr.city/"><img class="img-fluid" src="../assets/img/logos/DKSR_Logo_blau_kl.Rand.png" alt="DKSR Daten-Kompetenz für Städte und Regionen Logo"></a>
            <a href="https://www.stmfh.bayern.de/"><img class="stmfh-logo img-fluid" src="../assets/img/logos/stmfh_wappen.png" alt="Bayerisches Staatsministerium der Finanzen und für Heimat Logo"></a>
          </div>
        </div>
        <div class="layer lp-sixth-layer d-flex flex-column align-items-end">
          <h2 class="sil-header col-8">Über Open Data Bayern</h2>
          <div class="sil-quote col-9">
            Daten sind offen, wenn sie von allen frei genutzt, weiterverwendet 
            und geteilt werden können - eingeschränkt höchstens durch 
            Maßnahmen, die Ursprung und Offenheit der Daten bewahren. 
            <br>
            <span>– nach der <a href="https://opendefinition.org/"><u>Open Definition</u></a></span>
          </div>
          <div class="sil-logo-text d-flex justify-content-end w-100">
            <div class="sil-logo">
              <img src="../assets/img/logos/odb-logo-RGB.png" class="img-fluid" alt="">
            </div>

            <div class="sil-text col-9 d-flex flex-column">
              Hallo! Wir sind das Open Data Team der Bayerischen Agentur für Digitales “byte”. 
              Gemeinsam mit Verwaltung, der Open Data Community, 
              dem Bayerischen Staatsministerium für Digitales und vielen weiteren wollen wir eine Plattform mit offenen Daten aus Bayern aufbauen. 
              Mit dieser ersten Version stehen wir am Anfang, wir haben noch viel vor. 
              Schreibt uns gern eine Mail, wir freuen uns auf den Austausch mit euch! <br><br><br>
              <a href="mailto:open-data@byte.bayern" class="primary-button byte align-self-start" role="button">Kontakt zum Team aufnehmen</a>
            </div>
          </div>
          
        </div>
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
    @import "../styles/landing_page.scss";

  .site-wrapper .content {
    padding: 0 !important;
    margin: 0 !important;
  }
  </style>
  