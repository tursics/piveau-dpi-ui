<template>
  <!-- To-Do buttons!! -->
    <div id="landing-page" class="">
        <div class="layer first-layer d-flex justify-content-between align-items-between">
          <div class="fl-container-left d-flex flex-column">
            <div class="fl-banner">
              <span class="byte-color">Offene Daten</span><br>
              <span>aus Bayern <br class="responsive-remove">finden.</span>
            </div>
            <router-link to="/datasets"><span class="primary-button" role="button">Daten entdecken</span></router-link> <a href="/datasets"></a>
            <div class="fl-anchor d-flex flex-column align-items-center">
              <span>Mehr über Open Data Bayern erfahren</span>
              <a href="#second-layer"><img src="../assets/icon/icon-expand.svg" alt=""/></a>
            </div>
          </div>
          <div class="fl-side-image responsive-remove">
            <img src="../assets/img/landing_page/hero-placeholder-00.png" alt="">
          </div>
        </div>

        <div class="layer second-layer d-flex" id="second-layer">
          <div class="sl-side-image responsive-remove">
            <img src="../assets/img/landing_page/icon-data_900x900.png" alt="">
          </div>
          <div class="sl-text d-flex flex-column">
            <span class="section-title">UNSERE VISION</span>
            <span class="sl-banner">Wäre es nicht <br><span class="byte-color">toll</span>, wenn..</span>
            <span class="sl-subtitle">...offene Daten aus Bayern von allen frei genutzt,<br>
                  weiterverwendet und geteilt werden könnten?</span>
          </div>
        </div>
        <div class="layer third-layer">
          <!-- <div class="tl-image">
            <img src="../assets/img/landing_page/illus-arrowedpath.png" alt="">
          </div> -->
          <div class="tl-text-left d-flex flex-column">
            <span class="section-title">EURE IDEEN</span>
            <span class="tl-banner">Open Data Bayern<br> mitgestalten</span>
            <span class="tl-subtitle">Nur mit euren Ideen und Feedback <br>
                  kann Open Data Bayern richtig gut <br>
                  werden. Schreibt uns!</span>
            <span class="primary-button byte" role="button">Ideen teilen</span>
          </div>
          <div class="tl-text-right d-flex flex-column justify-content-end">
            <span>Open Data Bayern ist gerade noch ein “Minimum Viable <br> Product”, also eine erste Version. 
              Feedback und Ideen <br> helfen uns, die Plattform immer besser zu machen. <br><br>
            Interesse an einem Austausch zu Open Data?<br>
            Wir freuen uns auch auf eine <a href=" mailto:open-data@byte.bayern">E-Mail</a>!</span>
          </div>
        </div>
        <div class="layer fourth-layer">
          <div class="fol-container d-flex flex-column align-items-center">
            <div class="fol-header">Daten zum Loslegen</div>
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
                <div class="fold-card-icon" role="button">
                    <img src="../assets/icon/icon-nextcircled.svg" alt="">
                </div>
              </div>
              <div class="fol-card yellow d-flex flex-column justify-content-between">
                <div class="fol-card-image">
                  <img src="../assets/img/landing_page/icon-tap_64x64.png" alt="">
                </div>
                <div class="fol-card-text">
                  <span class="fol-card-header">Brauereigasthöfe in Bayern</span><br>
                  <span class="fol-card-subheader">Brauerbund Bayern</span><br><br>
                  <span class="fol-card-subtitle">Standorte von über 400 Brauereigasthöfen und -wirtschaften mit bayerischem Bier.</span>
                </div>
                <div class="fold-card-icon" role="button">
                    <img src="../assets/icon/icon-nextcircled.svg" alt="">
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
                <div class="fold-card-icon" role="button">
                    <img src="../assets/icon/icon-nextcircled.svg" alt="">
                </div>
              </div>
            </div>
            <router-link to="/datasets"><div class="fol-button primary-button" role="button">Mehr Daten entdecken</div></router-link>
          </div>
        </div>
        <div class="layer fifth-layer d-flex flex-column align-items-center">
          <div class="fil-header">Unsere starken Partner</div>
          <!-- ToDo @click -->
          <div class="fil-logos-container d-flex">
            <a href="https://www.stmd.bayern.de/"><img class="img-fluid" src="../assets/img/logos/StMD_RGB_Verbundlogo_Farbig_oS.png" alt="Bayerisches Staatsministerium für Digitales Logo"></a>
            <a href="http://geoportal.bayern.de/"><img class="img-fluid" src="../assets/img/logos/Logo_Geoportal_transparent_300dpi.png" alt="Geoportal Bayern Logo"></a>
            <img class="img-fluid" src="" alt="">
            <img class="img-fluid" src="" alt="">
          </div>
        </div>
        <!-- <div class="sixth-layer row">
          <div class="sil-left col-4 sil-logo">
            <img src="../assets/img/logos/odb-logo-RGB.png" alt="">
          </div>
          <div class="sil-right col-8 d-flex flex-column">
            <div class="sil-header">Über Open Data Bayern</div>
            <div class="sil-quote">
              Daten sind offen, wenn sie von allen frei genutzt, weiterverwendet <br>
              und geteilt werden können - eingeschränkt höchstens durch <br>
              Maßnahmen, die Ursprung und Offenheit der Daten bewahren. <br>
              <br>
              <span>– nach der <a href="https://opendefinition.org/">Open Definition</a></span>
            </div>
            <div class="sil-text">
                Hallo! - Wir sind Chris, Nhien, Felix und Luis - das Open Data Team der Bayerischen Agentur für Digitales <br>
                “byte”. Gemeinsam mit Verwaltung, der Open Data Community, dem Bayerischen Staatsministerium <br>
                für Digitales und vielen weiteren wollen wir eine Plattform mit offenen Daten aus Bayern aufbauen. <br>
                Mit dieser ersten Version stehen wir am Anfang, wir haben noch viel vor. Schreibt uns gern eine Mail, wir <br>
                freuen uns auf den Austausch mit euch!
            </div>
            <a href="mailto:open-data@byte.bayern"><span class="primary-button byte" role="button">Kontakt zum Team aufnehmen</span></a>
          </div>
        </div> -->
        <div class="layer sixth-layer d-flex flex-column align-items-end">
          <div class="sil-header col-8">Über Open Data Bayern</div>
          <div class="sil-quote col-8">
            Daten sind offen, wenn sie von allen frei genutzt, weiterverwendet 
            und geteilt werden können - eingeschränkt höchstens durch 
            Maßnahmen, die Ursprung und Offenheit der Daten bewahren. 
            <br>
            <span>– nach der <a href="https://opendefinition.org/">Open Definition</a></span>
          </div>
          <div class="sil-logo-text d-flex justify-content-end w-100">
            <div class="sil-logo">
              <img src="../assets/img/logos/odb-logo-RGB.png" alt="">
            </div>

            <div class="sil-text col-8">
              Hallo! - Wir sind Chris, Nhien, Felix und Luis - das Open Data Team der Bayerischen Agentur für Digitales 
              “byte”. Gemeinsam mit Verwaltung, der Open Data Community, dem Bayerischen Staatsministerium 
              für Digitales und vielen weiteren wollen wir eine Plattform mit offenen Daten aus Bayern aufbauen. 
              Mit dieser ersten Version stehen wir am Anfang, wir haben noch viel vor. Schreibt uns gern eine Mail, wir 
              freuen uns auf den Austausch mit euch!
            </div>
          </div>
          <a href="mailto:open-data@byte.bayern" class="primary-button byte align-self-center col-8" role="button">Kontakt zum Team aufnehmen</a>
          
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
    /* @import "../styles/static_pages.scss"; */
    .site-wrapper .content {
      padding: 0 !important;
      margin: 0 !important;
    }

    #landing-page {
      color: var(--bayern);
      font-display: 'Noto Sans';
    }
    .first-layer {
      height: 687px;
      z-index: 100;
    }

    .fl-container-left {
      margin-left: 120px;
      z-index: 100;

    }

    .fl-banner {
      font-size: 60px;
      font-family: 'Noto Sans Bold';
      line-height: 125%;
      color: var(--bayern);
      margin-top: 100px;
      margin-bottom: 40px;
    }

    .fl-banner > .top-line {
      color: var(--byte);
    }

    .fl-anchor {
      margin-top: 50px;
      color: #000000;
      font-size: 16px;
      line-height: 150%;
      width:fit-content
    }

    .fl-side-image {
      top: -106px;
      overflow: hidden;
      height: 793px;
      position: relative;
      z-index: 1;
    }

    .second-layer {
      background-color: #F0F8FF;
      height: 547px;
      max-height: fit-content;
      /* width: 100%; */
      z-index: 10;
    }

    .sl-side-image {
      align-self: end;
    }

    .sl-side-image img {
      /* width: 450px; */
      left: -390px;
      bottom: -390px;
      position: relative;
      z-index: 0;
    }

    .sl-text {
      z-index: 10;
      margin-top: 100px;
      margin-left: -250px;
    }

    .section-title {
      font-size: 13px;
      line-height: 150%;
      z-index: 4;
    }

    .sl-banner {
      font-size: 56px;
      font-family: 'Noto Sans Bold';
      line-height: 125%;
      color: var(--bayern);
      margin-top: 30px;
      margin-bottom: 30px
    }

    .sl-subtitle {
      size: 22px;
      line-height: 150%;
    }

    .third-layer {
      height: 772px;
      color: white;
      background-color: var(--bayern);
      background-image: url('../assets/img/landing_page/illus-arrowedpath.png');
      background-repeat: no-repeat;
      background-position: bottom 0 right 30%;
      z-index: 4;
    }

    .tl-text-left {
      margin-left: 90px;
      padding-top: 100px;
    }

    .tl-image {
      position: relative;
      top: 100px;
      justify-self: end;

    }

    .tl-banner {
      font-size: 56px;
      font-family: 'Noto Sans Bold';
      line-height: 125%;
      margin-top: 30px;
      margin-bottom: 30px;
      z-index: 4;
    }

    .tl-subtitle {
      font-size: 22px;
      line-height: 150%;
      margin-bottom: 40px;
      z-index: 4;
    }

    .tl-text-right {
      text-align: end;
      margin-right: 90px;
      size: 16px;
      line-height: 150%;
    }

    .third-layer a {
      color: white;
    }

    .fourth-layer {
      /* height: 885px; */
      padding-bottom: 40px;
    }

    .fol-container {
      margin-top: 110px;
    }

    .fol-header {
      font-size: 42px;
      font-family: 'Noto Sans Bold';
      line-height: 125%;
      padding-bottom: 45px;
    }

    .fol-cards {
      margin: 15px;
      margin-bottom: 50px;
    }

    .fol-card {
      padding: 25px;
      margin: 10px;
      height: 480px;
      width: 300px;
      border-radius: 12px;
    }
    .fol-card-image {
      margin-bottom: 70px;
    }
    .fol-card.blue {
      background-color: #E4F5FF;
    }
    .fol-card.yellow {
      background-color: #FFF9D0;
    }
    .fol-card.pink {
      background-color: #F0EDED;
    }

    .fol-card-text {
      /* margin-top: 60px; */
    }

    .fol-card-header {
      font-family: 'Noto Sans Bold';
      font-size: 24px;
      line-height: 125%;
    }

    .fol-card-subheader {
      font-family: 'Noto Sans Italic';
      font-size: 13px;
      line-height: 150%;
    }

    .fol-card-subtitle {
      font-size: 16px;
    }

    .fold-card-icon {
      align-self: flex-end;
    
    }
    .fold-card-icon img {
      width: 150%;
      filter: invert(15%) sepia(70%) saturate(2488%) hue-rotate(188deg) brightness(95%) contrast(102%);
    }

    .fifth-layer {
      height: 431px;
      background-color: #F0F8FF;
    }

    .fil-header, .sil-header {
      font-family: 'Noto Sans Bold';
      font-size: 42px;
      line-height: 125%;
      padding-top: 100px;
    }

    .fil-logos-container {
      margin-top: 55px;
    }

    .fil-logos-container img {
      height: 100px;
    }

    .sixth-layer {
      /* height: 832px; */
      width: 100%;
      padding-bottom: 80px;
    }

    .sil-quote {
      background-color: #FFF9D0;
      font-size: 22px;
      align-self: end;
      padding: 15px 95px;
      margin: 40px 0;
      padding-right: 120px;
    }
    .sil-quote span {
      font-family: 'Noto Sans Italic';
      font-size: 16px;
    }

    .sil-logo {
      max-width: 100%;
      height: auto;
    }

    .sil-logo img{
      height: 80px;

      /* position: relative; */
    }

    .sil-text {
      margin-left: 40px;
      padding-right: 60px;
    }

    .sixth-layer .primary-button {
      margin-top: 60px;
      margin-bottom: 60px;
    }
    .col-8 {
      flex: auto;
    }
    .primary-button {
      color: white;
      background-color: var(--bayern);
      border: 1.5px solid var(--bayern);
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 16px;
      letter-spacing: 4%;
      width: fit-content;
    }

    .primary-button.byte {
      background-color: var(--byte);
      border-color: var(--byte);
      color: white;
    }

    .byte-color {
      color: var(--byte);
    }

    .layer {

    }

    @media screen and (max-width:991px) {
      #landing-page {
        /* padding: 0px 10px !important; */
      }
      .responsive-remove {
        display: none;
      }
      .layer {
        display: flex;
        flex-direction: column;
        align-content: center;
        justify-content: center;
        text-align: center;
        margin: 0;
        height: fit-content;
        background-image: none;
        padding: 60px 60px;
        /* padding-bottom: 60px; */
      }

      .fl-container-left {
        margin: 0;
      }

      .fl-banner, .sl-text, .tl-text-left, .fol-container, .fil-header, .sil-header {
        margin-top: 0;
        padding-top: 0;
      }
      .fl-anchor {
        width: 100%;
      }

      .fl-side-image {
        display: none;
      }

      .sl-text {
        margin-left: 0;
      }

      .tl-text-left, .tl-text-right {
        margin: 0;
        text-align: center;
        align-items: center;
      }

      .tl-text-left {
        margin-bottom: 40px;
      }

      .fol-cards {
        justify-content: center !important;
      }

      .sixth-layer .col-8 {
        max-width: 100%;
      }

      .sil-quote {
        padding: 40px 25px;
      }
      .sil-logo-text {
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        width: 100%;
      }

      .sil-text {
        margin-left: 0;
        margin-top: 20px;
        padding: 40px 25px;
      }
    }

    @media screen and (max-width:576px) {
      
    }
  </style>
  