<template>
  <article class="py-0 px-0 my-0 text-center bg-white">
    <div class="py-11 mx-10">
      <h2 class="by-heading-2 text-by-blue-100 m-0">Unsere starken Partner</h2>
      <div class="mt-11">
        <h4 class="by-heading-4 text-by-blue-70">open bydata wird ermöglicht durch</h4>
        <div class="partner-image-container row">
          <div class="col-12 col-xl-4">
            <img src="../assets/img/partnerpage/Logo_col_Staatsregierung@2x.png">
          </div>
          <div class="col-12 col-xl-4">
            <span class="byte-logo"/>
          </div>
          <div class="col-12 col-xl-4">
            <img src="../assets/img/partnerpage/Logo_col_StMD@2x.png">
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-12 col-lg-6 mt-10">
          <h4 class="by-heading-4 text-by-blue-70 m-0 mb-9">Von Beginn an unterstützt von</h4>
          <div class="partner-image-container row">
            <div class="col-12 col-sm-6">
              <img src="../assets/img/partnerpage/Logo_col_StMFH@2x.png">
            </div>
            <div class="col-12 col-sm-6">
              <img src="../assets/img/partnerpage/Logo_col_GDI@2x.png">
            </div>
          </div>
        </div>
        <div class="col-12 col-lg-6 mt-9">
          <h4 class="by-heading-4 text-by-blue-70 m-0 mb-9">Entwickelt zusammen mit</h4>
          <div class="partner-image-container row">
            <div class="col-12 col-sm-6">
              <img src="../assets/img/partnerpage/Logo_col_DKSR@2x.png">
            </div>
            <div class="col-12 col-sm-6">
              <img src="../assets/img/partnerpage/Logo_col_Fraunhofer-Fokus@2x.png">
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="pt-10 pb-14 bg-by-neutral-5">
      <h4 class="by-heading-4 text-by-blue-80 m-0">Datenbereitsteller</h4>
      <div class="continuous-scrolling-text mt-5">
        <div class="marquee">
          <p>
            <span>Bayerisches Landesamt für Umwelt</span>
            <span>Universitätsbibliothek der Technischen Universität München</span>
            <span>Landkreis Cham</span>
            <span>Bayerische Staatsregierung</span>
            <span>Bayerisches Staatsministerium für Wohnen, Bau und Verkehr</span>
            <span>Landesamt für Digitalisierung, Breitband und Vermessung</span>
            <span>Stadt Würzburg</span>
            <span>Bayerisches Staatsministerium für Wirtschaft, Landesentwicklung und Energie</span>
            <span>Bayerisches Staatsministerium für Unterricht und Kultus</span>
            <span>Bayerische Landesanstalt für Wald und Forstwirtschaft (LWF)</span>
            <span>Bayerisches Staatsministerium für Gesundheit und Pflege</span>
            <span>Oberste Baubehörde im Bayerischen Staatsministerium des Innern, für Bau und Verkehr</span>
            <span>Bayerisches Breitbandzentrum Amberg</span>
            <span>Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen</span>
            <span>Amt für Digitalisierung, Breitband und Vermessung Augsburg</span>
            <span>Amt für Digitalisierung, Breitband und Vermessung Bamberg - Fachbereich Informations- und Kommunikationstechnik</span>
            <span>Bayerische Verwaltung für Ländliche Entwicklung - Bereich Zentrale Aufgaben</span>
            <span>Bayerisches Staatsministerium des Innern, für Sport und Integration</span>
            <span>Bayerisches Staatsministerium für Ernährung, Landwirtschaft und Forsten</span>
            <span>Bayern Innovativ</span>
            <span>Landratsamt Amberg-Sulzbach</span>
            <span>ZSHH am Landesamt für Digitalisierung, Breitband und Vermessung</span>
          </p>
          <p>
            <span>Bayerisches Landesamt für Umwelt</span>
          </p>
        </div>
      </div>
      <div class="text-by-neutral-100 by-copy-small-semibold mt-8">
        Mehr als 20 Datenbereitsteller aus ganz Bayern sind bereits dabei!
      </div>
      <div class="d-flex justify-content-center">
        <a
          href="/info"
          class="by-btn-secondary-medium-light mt-7">
          <span class="by-copy-large-semibold text-by-neutral-100">Selbst Daten bereitstellen</span>
        </a>
      </div>
    </div>
  </article>
</template>
<style>
.partner-image-container img {
  max-width: 100%;
  max-height: 4rem;
  display: block;
  margin-left: auto;
  margin-right: auto;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  filter: saturate(0);
}

.partner-image-container img:hover {
  filter: saturate(100%);
}

.partner-image-container .byte-logo {
  max-width: 100%;
  height: 5rem;
  max-height: 5rem;
  display: block;
  margin-left: auto;
  margin-right: auto;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  filter: none;
  background: center url("../assets/img/partnerpage/Logo_bw_byte.svg") no-repeat;

}

.partner-image-container .byte-logo:hover {
  background: center url("../assets/img/partnerpage/Logo_col_byte.svg") no-repeat;
}


</style>
<script>
export default {
  name: "Partners",
  metaInfo() {
    const title = "Partner - Open Data Bayern";
    return {
      titleTemplate(chunk) {
        return title;
      },
    };
  }
}
</script>
